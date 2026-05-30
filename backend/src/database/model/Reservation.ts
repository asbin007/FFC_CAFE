import { DataTypes, Model, Optional } from "sequelize";
import { sequelize } from "../connetion";

export type ReservationStatus = "Pending" | "Confirmed" | "Cancelled" | "Completed";

interface ReservationAttributes {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  guests: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  tableNumber: number | null;
  notes: string | null;
  status: ReservationStatus;
}

interface ReservationCreationAttributes
  extends Optional<
    ReservationAttributes,
    "id" | "status" | "email" | "tableNumber" | "notes"
  > {}

class Reservation
  extends Model<ReservationAttributes, ReservationCreationAttributes>
  implements ReservationAttributes
{
  public id!: number;
  public name!: string;
  public phone!: string;
  public email!: string | null;
  public guests!: number;
  public date!: string;
  public time!: string;
  public tableNumber!: number | null;
  public notes!: string | null;
  public status!: ReservationStatus;

  public readonly createdAt!: Date;
}

Reservation.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: true },
    guests: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 2 },
    date: { type: DataTypes.STRING, allowNull: false },
    time: { type: DataTypes.STRING, allowNull: false },
    tableNumber: { type: DataTypes.INTEGER, allowNull: true },
    notes: { type: DataTypes.TEXT, allowNull: true },
    status: {
      type: DataTypes.ENUM("Pending", "Confirmed", "Cancelled", "Completed"),
      defaultValue: "Pending",
    },
  },
  {
    sequelize,
    modelName: "Reservation",
    tableName: "reservations",
    timestamps: true,
  }
);

export default Reservation;
