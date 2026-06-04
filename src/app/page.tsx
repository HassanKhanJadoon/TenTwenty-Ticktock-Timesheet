import { redirect } from "next/navigation";

/** The app has no standalone landing page — send users into the dashboard
 *  (middleware bounces unauthenticated users to /login). */
export default function Home() {
  redirect("/dashboard");
}
