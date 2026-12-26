import Link from "next/link";
import { Clapperboard } from "lucide-react";

/**
 * The dashboard route is protected by Clerk. Sending anonymous visitors there
 * makes Clerk start the configured sign-in flow before protected APIs run.
 */
export function Nav() {
  return (
    <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
      <Link href="/" className="flex items-center gap-2 text-sm font-medium tracking-tight">
        <span className="grid size-8 place-items-center rounded-full bg-white text-black">
          <Clapperboard size={16} />
        </span>
        PitchForge
      </Link>
      <div className="flex items-center gap-3">
        <span className="hidden text-xs text-zinc-500 md:block">
          Your code deserves a better introduction.
        </span>
        <Link className="button button-secondary hidden sm:inline-flex" href="/dashboard">
          Sign in
        </Link>
        <Link className="button button-primary" href="/dashboard/new">
          Create a pitch
        </Link>
      </div>
    </nav>
  );
}
