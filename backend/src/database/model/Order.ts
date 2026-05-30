import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

export type OrderStatus = "Pending" | "Preparing" | "Completed";

interface OrderAttributes {
  id: number;
  tableNumber: number;
  status: OrderStatus;
  totalPrice: number;
}

interface OrderCreationAttributes extends Optional<OrderAttributes, "id" | "status"> {}

class Order extends Model<OrderAttributes, OrderCreationAttributes> implements OrderAttributes {
  public id!: number;
  public tableNumber!: number;
  public status!: OrderStatus;
  public totalPrice!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    tableNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("Pending", "Preparing", "Completed"),
      defaultValue: "Pending",
    },
    totalPrice: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    timestamps: true,
  }
);

export default Order;
