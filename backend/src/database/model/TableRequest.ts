import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

export type RequestType = "Call Waiter" | "Need Water" | "Get Bill";
export type RequestStatus = "Pending" | "Completed";

interface TableRequestAttributes {
  id: number;
  tableNumber: number;
  requestType: RequestType;
  status: RequestStatus;
}

interface TableRequestCreationAttributes
  extends Optional<TableRequestAttributes, "id" | "status"> {}

class TableRequest
  extends Model<TableRequestAttributes, TableRequestCreationAttributes>
  implements TableRequestAttributes
{
  public id!: number;
  public tableNumber!: number;
  public requestType!: RequestType;
  public status!: RequestStatus;

  public readonly createdAt!: Date;
}

TableRequest.init(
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
    requestType: {
      type: DataTypes.ENUM("Call Waiter", "Need Water", "Get Bill"),
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("Pending", "Completed"),
      defaultValue: "Pending",
    },
  },
  {
    sequelize,
    modelName: "TableRequest",
    tableName: "table_requests",
    timestamps: true,
  }
);

export default TableRequest;
