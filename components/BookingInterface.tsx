"use client";

import { useState, useRef, useEffect } from "react";
import { cricnetsApi } from "@/lib/api";

interface Message {
  role: "user" | "assistant";
  content: string;
  data?: any;
}

export default function BookingInterface() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi! I'm your Cricnets AI assistant. How can I help you today? You can ask me to book sessions, check availability, or list your bookings.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setLoading(true);

    try {
      const result = await cricnetsApi.interpret({ command: userMessage, execute: true });
      
      let responseContent = "I've processed your request.";
      
      // Simple heuristic to make the AI response more "chatty"
      if (typeof result === 'object' && result !== null) {
        if ('error' in result) {
            responseContent = `Sorry, I encountered an error: ${result.error}`;
        } else if ('message' in result) {
            responseContent = String(result.message);
        } else {
            responseContent = "I've successfully updated your bookings based on your request.";
        }
      }

      setMessages((prev) => [
        ...prev,
        { 
          role: "assistant", 
          content: responseContent,
          data: result 
        },
      ]);
    } catch (err: unknown) {
      setMessages((prev) => [
        ...prev,
        { 
          role: "assistant", 
          content: `Sorry, I'm having trouble connecting to the service. Please try again later. (${err instanceof Error ? err.message : "Unknown error"})` 
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const quickActions = [
    "Book tennis net for tomorrow 5pm",
    "Show available slots today",
    "List my bookings",
  ];

  return (
    <div className="flex h-[500px] w-full flex-col rounded-2xl border border-zinc-200 bg-white shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 animate-pulse rounded-full bg-green-500"></div>
          <h3 className="text-sm font-semibold">Cricnets AI</h3>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-4"
      >
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                msg.role === "user"
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100"
              }`}
            >
              <p className="whitespace-pre-wrap">{msg.content}</p>
              {msg.data && msg.role === "assistant" && (
                <details className="mt-2 text-xs opacity-70">
                    <summary className="cursor-pointer hover:underline">View details</summary>
                    <pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded bg-black/5 p-2 dark:bg-white/5">
                        {JSON.stringify(msg.data, null, 2)}
                    </pre>
                </details>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-zinc-100 px-4 py-2 text-sm dark:bg-zinc-800">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:0.2s]"></span>
                <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-zinc-400 [animation-delay:0.4s]"></span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="px-6 pb-2">
        <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
                <button
                    key={action}
                    onClick={() => {
                        setInput(action);
                    }}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 transition-colors"
                >
                    {action}
                </button>
            ))}
        </div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-6 pt-2">
        <div className="relative">
          <input
            type="text"
            className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-3 pl-4 pr-12 text-sm focus:border-zinc-500 focus:outline-none focus:ring-1 focus:ring-zinc-500 dark:border-zinc-800 dark:bg-zinc-900"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black p-1.5 text-white transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-white dark:text-black"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
