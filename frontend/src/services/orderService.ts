import API from "./api";

interface OrderPayload {
  tableNumber: number;
  items: { menuId: number; quantity: number }[];
}

export const placeOrder = async (payload: OrderPayload) => {
  const res = await API.post("/orders", payload);
  return res.data;
};

export const sendTableRequest = async (tableNumber: number, requestType: string) => {
  const res = await API.post("/table-request", { tableNumber, requestType });
  return res.data;
};
