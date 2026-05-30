import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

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

interface MenuAttributes {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  available: boolean;
}

interface MenuCreationAttributes extends Optional<MenuAttributes, "id" | "available"> {}

class Menu extends Model<MenuAttributes, MenuCreationAttributes> implements MenuAttributes {
  public id!: number;
  public name!: string;
  public description!: string;
  public price!: number;
  public image!: string;
  public category!: MenuCategory;
  public available!: boolean;
}

Menu.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    image: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    category: {
      type: DataTypes.ENUM(
        "Coffee",
        "Pizza",
        "Burger",
        "Drinks",
        "Snacks",
        "Hot Beverages",
        "Cold Beverages",
        "Desserts",
        "Thenduk",
        "Thukpa",
        "Sadeko",
        "Wings",
        "Sandwich",
        "Chopsuey",
        "Chilly",
        "Choila",
        "Sekuwa"
      ),
      allowNull: false,
    },
    available: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
  },
  {
    sequelize,
    modelName: "Menu",
    tableName: "menus",
    timestamps: true,
  }
);

export default Menu;
