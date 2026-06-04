import Link from "next/link";
import { UserMenu } from "./UserMenu";

export function Navbar() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            href="/dashboard"
            className="text-xl font-bold tracking-tight text-ink"
          >
            ticktock
          </Link>
          <nav className="hidden sm:block">
            <Link
              href="/dashboard"
              className="text-sm font-medium text-body transition-colors hover:text-ink"
            >
              Timesheets
            </Link>
          </nav>
        </div>
        <UserMenu />
      </div>
    </header>
  );
}
