import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { LoginForm } from "@/components/auth/LoginForm";

export default async function LoginPage() {
  // Already signed in? Skip the form.
  const session = await auth();
  if (session) redirect("/dashboard");

  return (
    <main className="flex min-h-screen">
      {/* Left: sign-in form */}
      <div className="flex w-full flex-col justify-center px-6 py-12 sm:px-12 lg:w-1/2 lg:px-20 xl:px-24">
        <div className="w-full max-w-xl">
          <h1 className="text-2xl font-bold text-ink">Welcome back</h1>
          <LoginForm />
        </div>
      </div>

      {/* Right: brand panel (hidden on small screens) */}
      <aside className="hidden bg-primary lg:flex lg:w-1/2 lg:flex-col lg:justify-center lg:px-20 xl:px-24">
        <h2 className="text-5xl font-bold tracking-tight text-white">ticktock</h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-white/90">
          Introducing ticktock, our cutting-edge timesheet web application
          designed to revolutionize how you manage employee work hours. With
          ticktock, you can effortlessly track and monitor employee attendance
          and productivity from anywhere, anytime, using any internet-connected
          device.
        </p>
      </aside>
    </main>
  );
}
