import Order from "./Order";
import OrderItem from "./OrderItem";
import Menu from "./Menu";
import Review from "./Review";

// Order has many OrderItems
Order.hasMany(OrderItem, {
  foreignKey: "orderId",
  as: "items",
  onDelete: "CASCADE",
});
OrderItem.belongsTo(Order, { foreignKey: "orderId", as: "order" });

// OrderItem belongs to Menu
OrderItem.belongsTo(Menu, { foreignKey: "menuId", as: "menu" });
Menu.hasMany(OrderItem, { foreignKey: "menuId", as: "orderItems" });

// Menu has many reviews
Menu.hasMany(Review, { foreignKey: "menuId", as: "reviews", onDelete: "CASCADE" });
Review.belongsTo(Menu, { foreignKey: "menuId", as: "menu" });

export { Order, OrderItem, Menu, Review };
