import API from "./api";
import type { Review } from "../utils/types";

export const fetchReviewsForMenu = async (menuId: number): Promise<Review[]> => {
  const res = await API.get(`/menu/${menuId}/reviews`);
  return res.data.data;
};

export interface ReviewPayload {
  rating: number;
  comment?: string;
  customerName?: string;
  tableNumber?: number;
}

export const submitReview = async (menuId: number, payload: ReviewPayload) => {
  const res = await API.post(`/menu/${menuId}/reviews`, payload);
  return res.data;
};
