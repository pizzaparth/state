import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

/**
 * Sessions only, for the owner. Nobody signs up: the owner account is created on the
 * server (lib/auth/owner.ts), which then signs it in through signInEmail with
 * rememberMe: false. That gives a browser-session cookie (gone when the browser closes)
 * and a server session that expires after one day. Demos have no session: they run in
 * the visitor's browser (lib/demo/local.ts).
 *
 * No email, password reset, verification or social sign-in exists.
 */
const baseURL = process.env.BETTER_AUTH_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const auth = betterAuth({
  baseURL,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      user: schema.users,
      session: schema.sessions,
      account: schema.accounts,
      verification: schema.verifications,
      rateLimit: schema.rateLimits,
    },
  }),
  emailAndPassword: {
    enabled: true,
    disableSignUp: true,
    requireEmailVerification: false,
    // Bounds hashing cost per request (scrypt on multi-kilobyte input is a cheap DoS)
    maxPasswordLength: 128,
  },
  session: {
    expiresIn: 60 * 60 * 24,
    updateAge: 60 * 60,
    // Signed copy of the session in a cookie, so page renders skip the session lookup.
    // The session token cookie is still required, sign-out clears both, and getViewer()
    // still loads the user row, so a deleted account is caught on its next request.
    cookieCache: { enabled: true, maxAge: 60 * 60 },
  },
  // Per-IP limits, stored in Postgres so they hold across serverless instances. The IP
  // comes from x-forwarded-for, which Vercel overwrites at the edge.
  rateLimit: {
    enabled: true,
    storage: "database",
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 10 },
      "/sign-up/email": { window: 60 * 60, max: 1 },
      "/request-password-reset": { window: 60 * 60, max: 1 },
    },
  },
  advanced: {
    // Secure cookies follow the origin's scheme, not NODE_ENV. A production build served
    // over plain http (npm run prod on http://localhost) must not mark them Secure:
    // Safari drops Secure cookies on http://localhost (Chrome and Firefox keep them), so
    // the owner's sign-in succeeded but no session cookie was stored.
    useSecureCookies: baseURL ? baseURL.startsWith("https://") : process.env.NODE_ENV === "production",
  },
  // Must stay last: lets Server Actions set auth cookies
  plugins: [nextCookies()],
});

export type Auth = typeof auth;
