import API from "./api";
import type { MenuItem } from "../utils/types";

export const fetchMenu = async (): Promise<MenuItem[]> => {
  const res = await API.get("/menu");
  return res.data.data;
};

export const fetchMenuByCategory = async (category: string): Promise<MenuItem[]> => {
  const res = await API.get(`/menu/category/${category}`);
  return res.data.data;
};
