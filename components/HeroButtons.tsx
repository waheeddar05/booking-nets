"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function HeroButtons() {
  const { data: session, status } = useSession();

  return (
    <div className="mt-10 flex items-center justify-center gap-x-6">
      {status === "loading" ? (
        <div className="h-6 w-16 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
      ) : session ? (
        <Link
          href="/bookings"
          className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100"
        >
          My Bookings
        </Link>
      ) : (
        <Link
          href="/auth/signin"
          className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100"
        >
          Login
        </Link>
      )}
      <Link
        href="/slots"
        className="rounded-full bg-black px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:bg-white dark:text-black dark:hover:bg-zinc-200"
      >
        View Slots
      </Link>
      <Link
        href="#assistant"
        className="text-sm font-semibold leading-6 text-zinc-900 dark:text-zinc-100"
      >
        AI Assistant <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
