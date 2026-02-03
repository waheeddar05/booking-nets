import Link from "next/link";
import BookingInterface from "@/components/BookingInterface";
import HeroButtons from "@/components/HeroButtons";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden bg-white px-6 py-24 dark:bg-black lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-6xl">
            Cricket Net Bookings, <span className="text-zinc-500">Reimagined.</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            The easiest way to book your practice sessions. Powered by AI to handle your requests naturally.
          </p>
          <HeroButtons />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-zinc-50 py-24 dark:bg-zinc-900/50 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-zinc-600 dark:text-zinc-400">Faster Bookings</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
              Everything you need to practice.
            </p>
            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Focus on your game, we'll handle the logistics. Our platform is designed for cricketers who want to spend more time in the nets.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-zinc-50">
                  <div className="h-5 w-5 flex-none text-zinc-600 dark:text-zinc-400">🤖</div>
                  AI Assistant
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  <p className="flex-auto">Just type what you want. "Book a net for tomorrow at 6 PM" and consider it done.</p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-zinc-50">
                  <div className="h-5 w-5 flex-none text-zinc-600 dark:text-zinc-400">📅</div>
                  Real-time Slots
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  <p className="flex-auto">Always see the most up-to-date availability for both tennis and leather ball nets.</p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900 dark:text-zinc-50">
                  <div className="h-5 w-5 flex-none text-zinc-600 dark:text-zinc-400">📱</div>
                  Easy Management
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600 dark:text-zinc-400">
                  <p className="flex-auto">View and manage all your bookings in one place. Cancel or reschedule with ease.</p>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section id="assistant" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center gap-12 lg:flex-row lg:items-start lg:gap-24">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
                Try the AI Assistant
              </h2>
              <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                Experience the future of bookings. Simply tell the assistant when you'd like to play.
            </p>
            <div className="mt-8 space-y-4">
              <p className="text-sm font-medium text-zinc-500">Try saying:</p>
              <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <li>• "Book a tennis ball session tomorrow at 5 PM"</li>
                <li>• "Show me available slots for today"</li>
                <li>• "Book 2 hours of leather ball practice for Saturday morning"</li>
              </ul>
            </div>
            </div>
            
            <div className="w-full max-w-md">
              <BookingInterface />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-zinc-200 py-12 dark:border-zinc-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
              <span className="rounded-lg bg-black px-2 py-1 text-white dark:bg-white dark:text-black">BN</span>
              <span>Booking Nets</span>
            </div>
            <p className="text-sm text-zinc-500">
              © {new Date().getFullYear()} Booking Nets. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/bookings" className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                My Bookings
              </Link>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                Support
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
