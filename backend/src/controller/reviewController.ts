import { Request, Response } from "express";
import Review from "../database/model/Review";
import Menu from "../database/model/Menu";

class ReviewController {
  async createReview(req: Request, res: Response): Promise<void> {
    try {
      const menuId = Number(req.params.id);
      const { rating, comment, customerName, tableNumber } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        res.status(400).json({ message: "Rating must be between 1 and 5" });
        return;
      }

      const menu = await Menu.findByPk(menuId);
      if (!menu) {
        res.status(404).json({ message: "Menu item not found" });
        return;
      }

      const review = await Review.create({
        menuId,
        rating,
        comment: comment ?? null,
        customerName: customerName ?? null,
        tableNumber: tableNumber ?? null,
      });

      res.status(201).json({ message: "Review submitted", data: review });
    } catch (error) {
      res.status(500).json({ message: "Failed to submit review", error });
    }
  }

  async getReviewsForMenu(req: Request, res: Response): Promise<void> {
    try {
      const menuId = Number(req.params.id);
      const reviews = await Review.findAll({
        where: { menuId },
        order: [["createdAt", "DESC"]],
      });
      res.status(200).json({ message: "Reviews fetched", data: reviews });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews", error });
    }
  }

  async getAllReviews(req: Request, res: Response): Promise<void> {
    try {
      const reviews = await Review.findAll({
        include: [{ model: Menu, as: "menu", attributes: ["id", "name", "image"] }],
        order: [["createdAt", "DESC"]],
      });
      res.status(200).json({ message: "Reviews fetched", data: reviews });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch reviews", error });
    }
  }

  async deleteReview(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const deleted = await Review.destroy({ where: { id } });
      if (!deleted) {
        res.status(404).json({ message: "Review not found" });
        return;
      }
      res.status(200).json({ message: "Review deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete review", error });
    }
  }
}

export default new ReviewController();
