export { auth as middleware } from "@/auth";

/**
 * Run the auth middleware on every page route except Next internals, the auth
 * API, and static files. The `authorized` callback in `auth.ts` decides which
 * routes require a session (currently anything under `/dashboard`).
 */
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
