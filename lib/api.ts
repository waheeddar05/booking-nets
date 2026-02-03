export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://cricnets-ai-production.up.railway.app";

export type BallType = "TENNIS" | "LEATHER";

export interface SlotStatus {
  startTime: string;
  available: boolean;
  ballType: BallType;
}

export interface Booking {
  id: number;
  startTime: string;
  durationMinutes: number;
  ballType: BallType;
  playerName?: string;
}

export interface BookingRequest {
  startTime: string;
  durationMinutes: number;
  ballType: BallType;
}

export interface MultiBookingRequest {
  startTimes: string[];
  ballType: BallType;
}

export interface InterpretRequest {
  command: string;
  execute?: boolean;
}

export const cricnetsApi = {
  async getSlots(date: string, ballType: BallType = "TENNIS"): Promise<SlotStatus[]> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/slots?date=${date}&ballType=${ballType}`);
    if (!res.ok) throw new Error("Failed to fetch slots");
    return res.json();
  },

  async createBooking(request: BookingRequest, token?: string): Promise<Booking> {
    const res = await fetch(`${API_BASE_URL}/api/bookings`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        ...(token ? { "Authorization": `Bearer ${token}` } : {})
      },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error("Failed to create booking");
    return res.json();
  },

  async createMultiBooking(request: MultiBookingRequest, token?: string): Promise<Booking[]> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/multi`, {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        ...(token ? { "Authorization": `Bearer ${token}` } : {})
      },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error("Failed to create multiple bookings");
    return res.json();
  },

  async getAllBookings(token?: string): Promise<Booking[]> {
    const res = await fetch(`${API_BASE_URL}/api/bookings`, {
      headers: token ? { "Authorization": `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error("Failed to fetch bookings");
    return res.json();
  },

  async getMyBookings(token: string): Promise<Booking[]> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/mine`, {
      headers: { "Authorization": `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Failed to fetch your bookings");
    return res.json();
  },

  async getBooking(id: number, token?: string): Promise<Booking> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/${id}`, {
      headers: token ? { "Authorization": `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error("Failed to fetch booking");
    return res.json();
  },

  async cancelBooking(id: number, token?: string): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/${id}`, {
      method: "DELETE",
      headers: token ? { "Authorization": `Bearer ${token}` } : {},
    });
    if (!res.ok) throw new Error("Failed to cancel booking");
  },


  async getUpcomingBookings(): Promise<Booking[]> {
    const res = await fetch(`${API_BASE_URL}/api/bookings/upcoming`);
    if (!res.ok) throw new Error("Failed to fetch upcoming bookings");
    return res.json();
  },

  async interpret(request: InterpretRequest): Promise<unknown> {
    const res = await fetch(`${API_BASE_URL}/mcp-client/interpret`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error("Failed to interpret command");
    return res.json();
  },
};
