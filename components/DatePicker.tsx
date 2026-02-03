"use client";

import { useState, useRef, useEffect } from "react";

interface DatePickerProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  daysToShow?: number;
}

export default function DatePicker({ selectedDate, onDateChange, daysToShow = 7 }: DatePickerProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [dates, setDates] = useState<Date[]>([]);

  useEffect(() => {
    // Generate dates starting from today
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const generatedDates: Date[] = [];
    for (let i = 0; i < daysToShow; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      generatedDates.push(date);
    }
    setDates(generatedDates);
  }, [daysToShow]);

  const formatDateForApi = (date: Date): string => {
    return date.toISOString().split("T")[0];
  };

  const getDayName = (date: Date): string => {
    return date.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
  };

  const getMonthName = (date: Date): string => {
    return date.toLocaleDateString("en-US", { month: "short" });
  };

  const isSelected = (date: Date): boolean => {
    return formatDateForApi(date) === selectedDate;
  };

  return (
    <div className="w-full">
      <div
        ref={scrollRef}
        className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {dates.map((date, index) => {
          const selected = isSelected(date);
          return (
            <button
              key={index}
              onClick={() => onDateChange(formatDateForApi(date))}
              className={`flex-shrink-0 flex flex-col items-center justify-center w-20 h-24 rounded-2xl border-2 transition-all duration-200 ${
                selected
                  ? "bg-blue-500 border-blue-500 text-white shadow-lg shadow-blue-500/30"
                  : "bg-white border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:shadow-md dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-300 dark:hover:border-zinc-600"
              }`}
            >
              <span className={`text-xs font-semibold tracking-wider ${
                selected ? "text-blue-100" : "text-zinc-400 dark:text-zinc-500"
              }`}>
                {getDayName(date)}
              </span>
              <span className={`text-2xl font-bold mt-1 ${
                selected ? "text-white" : "text-zinc-800 dark:text-zinc-200"
              }`}>
                {date.getDate()}
              </span>
              <span className={`text-xs font-medium ${
                selected ? "text-blue-100" : "text-zinc-400 dark:text-zinc-500"
              }`}>
                {getMonthName(date)}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
