import SlotViewer from "@/components/SlotViewer";
import Link from "next/link";

export default function SlotsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-black">
      <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-5xl">
              Available Slots
            </h1>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
              Check real-time availability for tennis and leather ball nets.
            </p>
          </div>

          <SlotViewer />

          <div className="mt-12 text-center">
            <Link
              href="/#assistant"
              className="inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition-colors"
            >
              <span>Book a session with AI</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="border-t border-zinc-200 py-12 dark:border-zinc-800 bg-white dark:bg-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <span className="rounded-lg bg-black px-2 py-1 text-white dark:bg-white dark:text-black">BN</span>
              <span>Booking Nets</span>
            </div>
            <p className="text-sm text-zinc-500">
              © {new Date().getFullYear()} Booking Nets. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
