import { Request, Response } from "express";
import TableRequest from "../database/model/TableRequest";

class TableRequestController {
  async createRequest(req: Request, res: Response): Promise<void> {
    try {
      const { tableNumber, requestType } = req.body;

      if (!tableNumber || !requestType) {
        res.status(400).json({ message: "tableNumber and requestType are required" });
        return;
      }

      const request = await TableRequest.create({ tableNumber, requestType });
      res.status(201).json({ message: "Request sent", data: request });
    } catch (error) {
      res.status(500).json({ message: "Failed to send request", error });
    }
  }

  async getAllRequests(req: Request, res: Response): Promise<void> {
    try {
      const requests = await TableRequest.findAll({ order: [["createdAt", "DESC"]] });
      res.status(200).json({ message: "Requests fetched", data: requests });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch requests", error });
    }
  }

  async updateRequest(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const { status } = req.body;

      const request = await TableRequest.findByPk(id);
      if (!request) {
        res.status(404).json({ message: "Request not found" });
        return;
      }

      await request.update({ status });
      res.status(200).json({ message: "Request updated", data: request });
    } catch (error) {
      res.status(500).json({ message: "Failed to update request", error });
    }
  }
}

export default new TableRequestController();
