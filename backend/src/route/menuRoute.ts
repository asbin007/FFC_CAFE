import { Router } from "express";
import menuController from "../controller/menuController";
import reviewController from "../controller/reviewController";

const router = Router();

router.get("/", menuController.getAllMenu);
router.post("/", menuController.createMenu);

// Reviews nested under menu items — MUST be before /:category
router.get("/:id/reviews", reviewController.getReviewsForMenu);
router.post("/:id/reviews", reviewController.createReview);

// CRUD by id
router.put("/:id", menuController.updateMenu);
router.delete("/:id", menuController.deleteMenu);

// Category filter — last because it's a catch-all param
router.get("/category/:category", menuController.getMenuByCategory);

export default router;
