import { useEffect, useState } from "react";
import API from "../services/api";
import type { OrderStatus } from "../utils/types";

export interface TableOrderItem {
  id: number;
  quantity: number;
  menu: { name: string; price: number };
}

export interface TableOrder {
  id: number;
  tableNumber: number;
  status: OrderStatus;
  totalPrice: number;
  createdAt: string;
  items: TableOrderItem[];
}

export const useTableOrders = (tableNumber: number | undefined) => {
  const [orders, setOrders] = useState<TableOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!tableNumber) {
      setLoading(false);
      return;
    }
    let active = true;

    const load = async () => {
      try {
        const res = await API.get(`/orders?tableNumber=${tableNumber}`);
        if (active) setOrders(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    load();
    const interval = setInterval(load, 8000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [tableNumber]);

  return { orders, loading };
};
