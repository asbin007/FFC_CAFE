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
  avgRating?: number;
  reviewCount?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Review {
  id: number;
  menuId: number;
  rating: number;
  comment: string | null;
  customerName: string | null;
  tableNumber: number | null;
  createdAt: string;
}
