import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { findUserByCredentials } from "@/data/users";

/**
 * NextAuth (Auth.js v5) configuration.
 *
 * - Dummy authentication via the Credentials provider against mock users.
 * - JWT session strategy so the token is stored in an httpOnly cookie.
 * - The `authorized` callback powers the middleware route guard.
 */
export const { handlers, auth, signIn, signOut } = NextAuth({
  trustHost: true,
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        const email = credentials?.email;
        const password = credentials?.password;
        if (typeof email !== "string" || typeof password !== "string") {
          return null;
        }
        const user = findUserByCredentials(email, password);
        if (!user) return null;
        return { id: user.id, name: user.name, email: user.email };
      },
    }),
  ],
  callbacks: {
    /** Used by the middleware to guard the dashboard. */
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");
      if (isOnDashboard) return isLoggedIn;
      return true;
    },
    session({ session, token }) {
      // Auth.js stores the user id on `token.sub` by default.
      if (session.user && token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
