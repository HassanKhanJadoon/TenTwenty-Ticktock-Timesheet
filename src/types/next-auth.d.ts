import type { DefaultSession } from "next-auth";

/** Augment the NextAuth session to carry the user id. */
declare module "next-auth" {
  interface Session {
    user: { id: string } & DefaultSession["user"];
  }
}
