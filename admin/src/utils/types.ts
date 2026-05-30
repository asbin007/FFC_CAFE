export type MenuCategory =
  | "Coffee"
  | "Pizza"
  | "Burger"
  | "Drinks"
  | "Snacks"
  | "Hot Beverages"
  | "Cold Beverages"
  | "Desserts"
  | "Thenduk"
  | "Thukpa"
  | "Sadeko"
  | "Wings"
  | "Sandwich"
  | "Chopsuey"
  | "Chilly"
  | "Choila"
  | "Sekuwa";
export type OrderStatus = "Pending" | "Preparing" | "Completed";

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  available: boolean;
}

export interface OrderItemWithMenu {
  id: number;
  quantity: number;
  menu: MenuItem;
}

export interface Order {
  id: number;
  tableNumber: number;
  status: OrderStatus;
  totalPrice: number;
  createdAt: string;
  items: OrderItemWithMenu[];
}

export interface TableRequest {
  id: number;
  tableNumber: number;
  requestType: string;
  status: "Pending" | "Completed";
  createdAt: string;
}
