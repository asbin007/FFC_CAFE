import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

interface ReviewAttributes {
  id: number;
  menuId: number;
  rating: number; // 1..5
  comment: string | null;
  customerName: string | null;
  tableNumber: number | null;
}

interface ReviewCreationAttributes
  extends Optional<
    ReviewAttributes,
    "id" | "comment" | "customerName" | "tableNumber"
  > {}

class Review
  extends Model<ReviewAttributes, ReviewCreationAttributes>
  implements ReviewAttributes
{
  public id!: number;
  public menuId!: number;
  public rating!: number;
  public comment!: string | null;
  public customerName!: string | null;
  public tableNumber!: number | null;

  public readonly createdAt!: Date;
}

Review.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    menuId: { type: DataTypes.INTEGER, allowNull: false },
    rating: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: { min: 1, max: 5 },
    },
    comment: { type: DataTypes.TEXT, allowNull: true },
    customerName: { type: DataTypes.STRING, allowNull: true },
    tableNumber: { type: DataTypes.INTEGER, allowNull: true },
  },
  {
    sequelize,
    modelName: "Review",
    tableName: "reviews",
    timestamps: true,
  }
);

export default Review;
