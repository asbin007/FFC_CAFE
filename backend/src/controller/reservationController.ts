import { Request, Response } from "express";
import Reservation from "../database/model/Reservation";

class ReservationController {
  async createReservation(req: Request, res: Response): Promise<void> {
    try {
      const { name, phone, email, guests, date, time, tableNumber, notes } = req.body;

      if (!name || !phone || !date || !time || !guests) {
        res.status(400).json({
          message: "name, phone, guests, date, and time are required",
        });
        return;
      }

      // Optional: prevent double booking same table at same date+time
      if (tableNumber) {
        const conflict = await Reservation.findOne({
          where: { tableNumber, date, time, status: "Confirmed" },
        });
        if (conflict) {
          res.status(409).json({
            message: `Table ${tableNumber} is already booked for ${date} at ${time}`,
          });
          return;
        }
      }

      const reservation = await Reservation.create({
        name,
        phone,
        email: email ?? null,
        guests,
        date,
        time,
        tableNumber: tableNumber ?? null,
        notes: notes ?? null,
      });

      res.status(201).json({
        message: "Reservation request received",
        data: reservation,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to create reservation", error });
    }
  }

  async getAllReservations(req: Request, res: Response): Promise<void> {
    try {
      const { date } = req.query;
      const where: Record<string, unknown> = {};
      if (date) where.date = date;

      const reservations = await Reservation.findAll({
        where,
        order: [
          ["date", "DESC"],
          ["time", "ASC"],
        ],
      });
      res.status(200).json({ message: "Reservations fetched", data: reservations });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reservations", error });
    }
  }

  async updateReservation(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const reservation = await Reservation.findByPk(id);

      if (!reservation) {
        res.status(404).json({ message: "Reservation not found" });
        return;
      }

      await reservation.update(req.body);
      res.status(200).json({ message: "Reservation updated", data: reservation });
    } catch (error) {
      res.status(500).json({ message: "Failed to update reservation", error });
    }
  }

  async deleteReservation(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const deleted = await Reservation.destroy({ where: { id } });
      if (!deleted) {
        res.status(404).json({ message: "Reservation not found" });
        return;
      }
      res.status(200).json({ message: "Reservation deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete reservation", error });
    }
  }
}

export default new ReservationController();
