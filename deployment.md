# Deploying State on Vercel

This guide is based on `lib/env.ts`, `next.config.ts`, `drizzle.config.ts` and section 6 of the README.

## How it fits together

- **Vercel** builds the Next.js app with `next build` and runs pages, Server Actions and middleware as serverless functions. There is no separate server.
- **Neon** hosts Postgres. Locally, `localhost` URLs use `node-postgres`. Any Neon host uses Neon's WebSocket driver (`@neondatabase/serverless`), which suits serverless.
- **Migrations** live in `db/migrations/` and run through `drizzle-kit`. Vercel never runs them. You run them yourself, from your machine, against the Neon database.
- **Startup check:** `instrumentation.ts` calls `assertServerEnv()` when the server boots. In production it throws `Unsafe production configuration: …` if any required variable is missing or unsafe. A bad config fails loudly instead of running insecurely.

## Step 1: Set up Neon

1. Sign in at neon.tech. Create a project, picking the region nearest your Vercel region (default `iad1`, US East).
2. Create a database named `state`, or keep the default `neondb`.
3. Open **Connect** and turn on **Connection pooling**. Copy that string. Its host contains `-pooler`:
   ```
   postgresql://user:pass@ep-xxx-pooler.us-east-2.aws.neon.tech/state?sslmode=require
   ```
   Pooling matters on Vercel. Each function instance opens its own connections (up to `DATABASE_POOL_MAX`, default 10), and the pooler keeps that number down.

## Step 2: Run migrations against Neon

From the project root:

```sh
DATABASE_URL="postgresql://…-pooler…/state?sslmode=require" npm run db:migrate
```

- This applies every file in `db/migrations/` in order and records them in Drizzle's migrations table. Running it again only applies new files.
- Don't use `npm run db:push` in production. It changes the schema directly, without migration history.
- **Warning:** migration `0016` deletes every existing account. That is harmless on a new database. Don't point this command at a database whose data you want to keep.
- Later, when you change the schema, run `npm run db:generate`, commit the new migration, and run `db:migrate` against Neon before or right after the deploy that needs it.

## Step 3: Generate secrets

```sh
openssl rand -base64 32   # use as BETTER_AUTH_SECRET
```

Choose an `OWNER_CODE`. It is the only login for the one permanent account, so make it long and random. A password manager entry works well. Never commit it.

## Step 4: Create the Vercel project

1. Go to vercel.com/new and connect GitHub. Import `pizzaparth/state`.
2. Framework preset: **Next.js**, detected from the repo. Leave these at their defaults:
   - Build command: `next build`
   - Output directory: `.next`. `NEXT_DIST_DIR` is only for local tooling, so don't set it on Vercel.
   - Install command: `npm install`. The repo has `package-lock.json`, so Vercel uses npm.
3. Node version: Settings → General → Node.js Version. Pick the current LTS (22.x). `package.json` has no `engines` field, so this setting decides.

## Step 5: Environment variables

Add these in the import screen or under **Settings → Environment Variables**. Scope them to **Production**, and also **Preview** if you want preview deploys to work.

| Variable | Required | Value / notes |
|---|---|---|
| `DATABASE_URL` | yes | Neon pooled string from step 1 |
| `BETTER_AUTH_SECRET` | yes | 32+ random characters. Rejected if it equals the example value in `.env.example` |
| `OWNER_CODE` | yes | Your private sign-in code |
| `BETTER_AUTH_URL` | no | Leave empty. On Vercel it defaults to the production domain (`VERCEL_PROJECT_PRODUCTION_URL`) |
| `NEXT_PUBLIC_APP_URL` | no | Same as above |
| `DATABASE_POOL_MAX` | no | Connections per instance, default 10. Lower it (e.g. 5) if Neon reports too many connections |
| `SENTRY_DSN`, `NEXT_PUBLIC_SENTRY_DSN` | no | Only if you use Sentry |

Things to watch:

- Don't copy your local `.env` as-is. Its `BETTER_AUTH_URL=http://localhost:3000` fails the https check, and the example secret is rejected.
- `NEXT_PUBLIC_*` values are baked in at build time. After changing one, redeploy.
- **Preview deployments** get a different URL from production, but the auth URL still defaults to the production domain. Sign-in on preview URLs can therefore fail the origin check. Either give Preview its own `BETTER_AUTH_URL`, or treat production as the only place to sign in.
- Consider a separate Neon **branch** for Preview, so previews don't write to production data.

## Step 6: Check the build locally

```sh
npm run typecheck && npm run lint && npm run build
```

Vercel runs the same `next build`. Any type or lint error that fails here fails there too, and fixing it locally is faster than reading build logs.

Untracked folders (`branding/`, `user-simulation-tests/`) are not in git, so Vercel never sees them. Commit anything the app needs at runtime.

## Step 7: Deploy

**Option A: Git (recommended).** Click **Deploy** on the import screen. After that:

- every push to `main` creates a production deploy;
- every push to another branch or PR creates a preview deploy.

**Option B: CLI.**

```sh
npm i -g vercel
vercel login
vercel link                          # attach this folder to the Vercel project
vercel env pull .env.vercel.local    # optional: copy remote env vars locally to inspect
vercel --prod                        # build and deploy production
```

## Step 8: Verify the deployment

1. Open `https://<project>.vercel.app`. The landing page is served at `/` (rewritten from `/home`).
2. Sign in with `OWNER_CODE` and create a task. A successful write confirms that the database and Server Actions work.
3. Sign out and start a demo. It should open Today with sample data. The demo runs in the browser (PGlite in IndexedDB) and makes no database requests; it is deleted on sign-out or tab close. The build copies PGlite's files to `public/pglite/` (`scripts/copy-pglite.mjs`, run by `prebuild`).
4. Check the security headers: `curl -I https://<project>.vercel.app`. You should see `Strict-Transport-Security` and `X-Frame-Options: DENY`.

## Step 9: Custom domain (optional)

1. Go to Settings → Domains and add your domain.
2. Set the DNS records Vercel shows: an `A` record for the apex, a `CNAME` for `www`.
3. Mark that domain as the production domain. `VERCEL_PROJECT_PRODUCTION_URL` then points to it, and the auth URLs follow automatically.
4. To be explicit, set `BETTER_AUTH_URL` and `NEXT_PUBLIC_APP_URL` to `https://yourdomain.com` and redeploy.

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Every page returns 500; logs show `Unsafe production configuration` | Missing or unsafe env var | Read the listed problems, fix the vars, redeploy |
| `relation "…" does not exist` | Migrations not run on this database | Step 2 |
| Neon `too many connections` | Non-pooled URL, or pool too large | Use the `-pooler` host; lower `DATABASE_POOL_MAX` |
| Sign-in loops or the auth request is rejected | Auth URL doesn't match the domain you're visiting | Set `BETTER_AUTH_URL` to that exact origin |
| Build fails on types | Type error not caught locally | `npm run typecheck`, fix, push |
| Slow first request | Cold start plus Neon compute waking from suspend | Normal on the free tier. Put the Vercel and Neon regions next to each other |

Logs are in Vercel → project → **Deployments → (deployment) → Runtime Logs**, or run `vercel logs <url>`.

## Known leftovers

`next.config.ts` still allows Razorpay in its `Permissions-Policy`, and there are `0007_payments` and `0008_invitations` migrations. AGENTS.md forbids payments and invitations. These don't block deploying, but you may want to remove them.
