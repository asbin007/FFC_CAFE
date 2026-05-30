import { Request, Response } from "express";
import Table from "../database/model/Table";

class TableController {
  async getAllTables(req: Request, res: Response): Promise<void> {
    try {
      const tables = await Table.findAll({ order: [["number", "ASC"]] });
      res.status(200).json({ message: "Tables fetched", data: tables });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch tables", error });
    }
  }

  async createTable(req: Request, res: Response): Promise<void> {
    try {
      const { number, name, capacity, isActive } = req.body;
      if (!number) {
        res.status(400).json({ message: "Table number is required" });
        return;
      }

      const exists = await Table.findOne({ where: { number } });
      if (exists) {
        res.status(409).json({ message: `Table ${number} already exists` });
        return;
      }

      const table = await Table.create({
        number,
        name: name ?? null,
        capacity: capacity ?? 4,
        isActive: isActive ?? true,
      });
      res.status(201).json({ message: "Table created", data: table });
    } catch (error) {
      res.status(500).json({ message: "Failed to create table", error });
    }
  }

  async updateTable(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const table = await Table.findByPk(id);
      if (!table) {
        res.status(404).json({ message: "Table not found" });
        return;
      }
      await table.update(req.body);
      res.status(200).json({ message: "Table updated", data: table });
    } catch (error) {
      res.status(500).json({ message: "Failed to update table", error });
    }
  }

  async deleteTable(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const deleted = await Table.destroy({ where: { id } });
      if (!deleted) {
        res.status(404).json({ message: "Table not found" });
        return;
      }
      res.status(200).json({ message: "Table deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete table", error });
    }
  }
}

export default new TableController();
