"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { cricnetsApi, Booking } from "@/lib/api";

export default function BookingsPage() {
  const { data: session, status } = useSession();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBookings = async () => {
    if (status !== "authenticated") {
        setLoading(false);
        return;
    }
    
    setLoading(true);
    try {
      const token = session?.user?.accessToken;
      const isAdmin = session?.user?.role === "ADMIN" || session?.user?.role === "SUPER_ADMIN";
      
      let data;
      if (isAdmin) {
        data = await cricnetsApi.getAllBookings(token);
      } else if (token) {
        data = await cricnetsApi.getMyBookings(token);
      } else {
        data = [];
      }
      setBookings(data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status !== "loading") {
        fetchBookings();
    }
  }, [status, session]);

  const handleCancel = async (id: number) => {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    try {
      await cricnetsApi.cancelBooking(id, session?.user?.accessToken);
      setBookings(bookings.filter((b) => b.id !== id));
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : "Failed to cancel booking");
    }
  };

  if (status === "unauthenticated") {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
            <h1 className="text-2xl font-bold">Please log in to view your bookings</h1>
            <p className="mt-2 text-zinc-600">You need an account to manage your sessions.</p>
            <Link href="/" className="mt-6 text-sm font-semibold text-black underline dark:text-white">
                Go back home
            </Link>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-6 dark:bg-black lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">My Bookings</h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">Manage your upcoming and past cricket net sessions.</p>
          </div>
          <button
            onClick={fetchBookings}
            className="inline-flex items-center justify-center rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700"
          >
            <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Refresh
          </button>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-800 dark:border-zinc-700 dark:border-t-zinc-200"></div>
            <p className="mt-4 text-sm text-zinc-500">Loading your bookings...</p>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-900/30 dark:bg-red-900/10">
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <button 
                onClick={fetchBookings}
                className="mt-4 text-sm font-semibold text-red-700 underline dark:text-red-300"
            >
                Try again
            </button>
          </div>
        ) : bookings.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-zinc-300 p-24 text-center dark:border-zinc-700">
            <p className="text-zinc-500">You don't have any bookings yet.</p>
            <Link 
                href="/#assistant" 
                className="mt-4 inline-block text-sm font-semibold text-black underline dark:text-white"
            >
                Make your first booking
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {bookings.map((booking) => (
              <div
                key={booking.id}
                className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-full ${booking.ballType === 'LEATHER' ? 'bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400'}`}>
                    {booking.ballType === 'LEATHER' ? '🏏' : '🎾'}
                  </div>
                  <div>
                    <p className="font-bold text-zinc-900 dark:text-zinc-50">{booking.playerName}</p>
                    <p className="text-sm text-zinc-500">
                      {new Date(booking.startTime).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} at {new Date(booking.startTime).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                        <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">{booking.durationMinutes} mins</span>
                        <span className="text-zinc-300 dark:text-zinc-700">•</span>
                        <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">{booking.ballType} BALL</span>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleCancel(booking.id)}
                  className="rounded-full bg-red-50 px-6 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                >
                  Cancel Booking
                </button>
              </div>
            ))}
          </div>
        )}
        
        <div className="mt-12 text-center">
            <Link href="/" className="text-sm font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200">
                ← Back to home
            </Link>
        </div>
      </div>
    </div>
  );
}
