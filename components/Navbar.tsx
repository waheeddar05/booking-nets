"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data: session } = useSession();

  const isAdmin = session?.user?.role === "ADMIN" || session?.user?.role === "SUPER_ADMIN";

  return (
    <nav className="fixed top-0 z-50 w-full border-b border-zinc-200 bg-white/80 backdrop-blur-md dark:border-zinc-800 dark:bg-black/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 justify-between">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <span className="rounded-lg bg-black px-2 py-1 text-white dark:bg-white dark:text-black">BN</span>
              <span>Booking Nets</span>
            </Link>
          </div>
          
          <div className="hidden items-center gap-8 md:flex">
            <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors">
              Home
            </Link>
            <Link href="/slots" className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors">
              View Slots
            </Link>
            <Link href="/bookings" className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors">
              My Bookings
            </Link>
            {isAdmin && (
              <Link href="/admin" className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors">
                Admin
              </Link>
            )}
            {session ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-zinc-600 dark:text-zinc-400">{session.user?.name}</span>
                <button 
                  onClick={() => signOut()}
                  className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button 
                onClick={() => signIn('google')}
                className="text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:white transition-colors"
              >
                Login
              </button>
            )}
            <Link 
              href="/#assistant" 
              className="rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:bg-white dark:text-black"
            >
              AI Assistant
            </Link>
          </div>

          <div className="flex items-center md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-black px-4 pt-2 pb-6 space-y-1">
          <Link 
            href="/" 
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            onClick={() => setIsOpen(false)}
          >
            Home
          </Link>
          <Link 
            href="/slots" 
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            onClick={() => setIsOpen(false)}
          >
            View Slots
          </Link>
          <Link 
            href="/bookings" 
            className="block rounded-md px-3 py-2 text-base font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-900"
            onClick={() => setIsOpen(false)}
          >
            My Bookings
          </Link>
          <Link 
            href="/#assistant" 
            className="block rounded-md bg-black px-3 py-2 text-base font-medium text-white text-center dark:bg-white dark:text-black"
            onClick={() => setIsOpen(false)}
          >
            AI Assistant
          </Link>
        </div>
      )}
    </nav>
  );
}
