import { Request, Response } from "express";
import { fn, col } from "sequelize";
import Menu from "../database/model/Menu";
import Review from "../database/model/Review";

class MenuController {
  async getAllMenu(req: Request, res: Response): Promise<void> {
    try {
      const menus = await Menu.findAll({ order: [["id", "ASC"]] });

      // Compute aggregates per menu (avg rating, review count)
      const aggregates = (await Review.findAll({
        attributes: [
          "menuId",
          [fn("AVG", col("rating")), "avgRating"],
          [fn("COUNT", col("id")), "reviewCount"],
        ],
        group: ["menuId"],
        raw: true,
      })) as unknown as { menuId: number; avgRating: string; reviewCount: string }[];

      const aggMap = new Map(
        aggregates.map((a) => [
          Number(a.menuId),
          {
            avgRating: Number(a.avgRating),
            reviewCount: Number(a.reviewCount),
          },
        ])
      );

      const enriched = menus.map((m) => {
        const a = aggMap.get(m.id);
        return {
          ...m.toJSON(),
          avgRating: a ? Number(a.avgRating.toFixed(1)) : 0,
          reviewCount: a ? a.reviewCount : 0,
        };
      });

      res.status(200).json({ message: "Menu fetched successfully", data: enriched });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu", error });
    }
  }

  async getMenuByCategory(req: Request, res: Response): Promise<void> {
    try {
      const { category } = req.params;
      const menus = await Menu.findAll({ where: { category } });
      res.status(200).json({ message: "Menu fetched successfully", data: menus });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch menu", error });
    }
  }

  async createMenu(req: Request, res: Response): Promise<void> {
    try {
      const { name, description, price, image, category, available } = req.body;

      if (!name || !description || !price || !image || !category) {
        res.status(400).json({ message: "All fields are required" });
        return;
      }

      const menu = await Menu.create({
        name,
        description,
        price,
        image,
        category,
        available: available ?? true,
      });

      res.status(201).json({ message: "Menu item created", data: menu });
    } catch (error) {
      res.status(500).json({ message: "Failed to create menu", error });
    }
  }

  async updateMenu(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const menu = await Menu.findByPk(id);

      if (!menu) {
        res.status(404).json({ message: "Menu item not found" });
        return;
      }

      await menu.update(req.body);
      res.status(200).json({ message: "Menu updated", data: menu });
    } catch (error) {
      res.status(500).json({ message: "Failed to update menu", error });
    }
  }

  async deleteMenu(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const deleted = await Menu.destroy({ where: { id } });

      if (!deleted) {
        res.status(404).json({ message: "Menu item not found" });
        return;
      }

      res.status(200).json({ message: "Menu deleted" });
    } catch (error) {
      res.status(500).json({ message: "Failed to delete menu", error });
    }
  }
}

export default new MenuController();
