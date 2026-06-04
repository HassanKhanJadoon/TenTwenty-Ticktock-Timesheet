"use client";

import { SessionProvider } from "next-auth/react";

/**
 * Client-side providers mounted once at the root.
 * SessionProvider exposes the NextAuth session to `useSession()`.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return <SessionProvider>{children}</SessionProvider>;
}
