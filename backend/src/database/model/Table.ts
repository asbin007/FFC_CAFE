import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

interface TableAttributes {
  id: number;
  number: number; // table number shown to customers
  name: string | null; // optional friendly name (e.g., "Window 1")
  capacity: number;
  isActive: boolean;
}

interface TableCreationAttributes
  extends Optional<TableAttributes, "id" | "name" | "isActive" | "capacity"> {}

class Table
  extends Model<TableAttributes, TableCreationAttributes>
  implements TableAttributes
{
  public id!: number;
  public number!: number;
  public name!: string | null;
  public capacity!: number;
  public isActive!: boolean;
}

Table.init(
  {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    number: { type: DataTypes.INTEGER, allowNull: false, unique: true },
    name: { type: DataTypes.STRING, allowNull: true },
    capacity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 4 },
    isActive: { type: DataTypes.BOOLEAN, defaultValue: true },
  },
  {
    sequelize,
    modelName: "Table",
    tableName: "tables",
    timestamps: true,
  }
);

export default Table;
