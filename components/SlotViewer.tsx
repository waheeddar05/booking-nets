"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { cricnetsApi, SlotStatus, BallType } from "@/lib/api";
import DatePicker from "./DatePicker";

export default function SlotViewer() {
  const { data: session } = useSession();
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [ballType, setBallType] = useState<BallType>("TENNIS");
  const [slots, setSlots] = useState<SlotStatus[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [isBooking, setIsBooking] = useState(false);
  const [bookingMessage, setBookingMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  useEffect(() => {
    const fetchSlots = async () => {
      setLoading(true);
      setError(null);
      setSelectedSlots([]);
      setBookingMessage(null);
      try {
        const data = await cricnetsApi.getSlots(date, ballType);
        setSlots(data);
      } catch (err) {
        setError("Failed to load slots. Please check if the API is running.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [date, ballType]);

  const toggleSlotSelection = (startTime: string) => {
    setSelectedSlots(prev => 
      prev.includes(startTime) 
        ? prev.filter(s => s !== startTime)
        : [...prev, startTime]
    );
  };

  const handleBooking = async () => {
    if (selectedSlots.length === 0) return;

    if (!session) {
      setBookingMessage({ type: 'error', text: 'Please login to book slots.' });
      return;
    }

    setIsBooking(true);
    setBookingMessage(null);
    try {
      const token = session?.user?.accessToken;
      if (selectedSlots.length === 1) {
        await cricnetsApi.createBooking({
          startTime: selectedSlots[0],
          durationMinutes: 60, // Assuming 60 mins per slot
          ballType: ballType
        }, token);
      } else {
        await cricnetsApi.createMultiBooking({
          startTimes: selectedSlots,
          ballType: ballType
        }, token);
      }
      
      setBookingMessage({ type: 'success', text: 'Booking successful!' });
      setSelectedSlots([]);
      
      // Refresh slots
      const data = await cricnetsApi.getSlots(date, ballType);
      setSlots(data);
    } catch (err) {
      setBookingMessage({ type: 'error', text: 'Failed to book slots. Please try again.' });
      console.error(err);
    } finally {
      setIsBooking(false);
    }
  };

  const formatTime = (isoString: string) => {
    return new Date(isoString).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
      {/* Date Picker */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-3 text-zinc-600 dark:text-zinc-400">Select Date</label>
        <DatePicker selectedDate={date} onDateChange={setDate} daysToShow={7} />
      </div>

      {/* Ball Type Selector */}
      <div className="mb-8">
        <label className="block text-sm font-medium mb-2 text-zinc-600 dark:text-zinc-400">Ball Type</label>
        <div className="flex gap-2 max-w-xs">
          <button
            onClick={() => setBallType("TENNIS")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              ballType === "TENNIS"
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            Tennis
          </button>
          <button
            onClick={() => setBallType("LEATHER")}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              ballType === "LEATHER"
                ? "bg-black text-white dark:bg-white dark:text-black"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700"
            }`}
          >
            Leather
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-zinc-300 border-t-black dark:border-zinc-700 dark:border-t-white"></div>
        </div>
      ) : error ? (
        <div className="p-4 rounded-lg bg-red-50 text-red-600 border border-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-900/30">
          {error}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {slots.length > 0 ? (
            slots.map((slot, index) => {
              const isSelected = selectedSlots.includes(slot.startTime);
              return (
                <button
                  key={index}
                  disabled={!slot.available}
                  onClick={() => toggleSlotSelection(slot.startTime)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    slot.available
                      ? isSelected
                        ? "border-black bg-black text-white dark:border-white dark:bg-white dark:text-black"
                        : "border-green-200 bg-green-50 dark:border-green-900/30 dark:bg-green-900/10 hover:border-green-400"
                      : "border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50 opacity-60 cursor-not-allowed"
                  }`}
                >
                  <div className={`text-sm font-semibold ${
                    slot.available && isSelected 
                      ? "text-inherit" 
                      : "text-zinc-900 dark:text-zinc-100"
                  }`}>
                    {formatTime(slot.startTime)}
                  </div>
                  <div className={`text-[10px] uppercase tracking-wider font-bold mt-1 ${
                    slot.available 
                      ? isSelected 
                        ? "text-zinc-300 dark:text-zinc-700"
                        : "text-green-600 dark:text-green-400" 
                      : "text-zinc-500"
                  }`}>
                    {slot.available ? (isSelected ? "Selected" : "Available") : "Booked"}
                  </div>
                </button>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center text-zinc-500">
              No slots available for this selection.
            </div>
          )}
        </div>
      )}

      {/* Booking Form */}
      {selectedSlots.length > 0 && (
        <div className="mt-8 p-6 border-t border-zinc-200 dark:border-zinc-800">
          <h4 className="text-lg font-semibold mb-4 text-zinc-900 dark:text-zinc-50">Complete your booking</h4>
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                onClick={handleBooking}
                disabled={isBooking}
                className="px-6 py-2.5 bg-black text-white dark:bg-white dark:text-black rounded-full font-semibold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isBooking ? "Booking..." : `Book ${selectedSlots.length} slot${selectedSlots.length > 1 ? 's' : ''}`}
              </button>
              <button
                onClick={() => setSelectedSlots([])}
                className="text-sm text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200"
              >
                Cancel selection
              </button>
            </div>
          </div>
        </div>
      )}

      {bookingMessage && (
        <div className={`mt-6 p-4 rounded-lg border ${
          bookingMessage.type === 'success' 
            ? "bg-green-50 border-green-200 text-green-700 dark:bg-green-900/20 dark:border-green-900/30 dark:text-green-400" 
            : "bg-red-50 border-red-200 text-red-700 dark:bg-red-900/20 dark:border-red-900/30 dark:text-red-400"
        }`}>
          {bookingMessage.text}
        </div>
      )}

      <div className="mt-8 flex items-center gap-4 text-xs text-zinc-500">
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-green-500"></div>
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded-full bg-zinc-300 dark:bg-zinc-700"></div>
          <span>Booked</span>
        </div>
      </div>
    </div>
  );
}
