import API from "./api";

export interface ReservationPayload {
  name: string;
  phone: string;
  email?: string;
  guests: number;
  date: string;
  time: string;
  tableNumber?: number;
  notes?: string;
}

export const createReservation = async (payload: ReservationPayload) => {
  const res = await API.post("/reservations", payload);
  return res.data;
};
