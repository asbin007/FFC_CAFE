import { Router } from "express";
import reviewController from "../controller/reviewController";

const router = Router();

// All reviews (admin)
router.get("/", reviewController.getAllReviews);
router.delete("/:id", reviewController.deleteReview);

export default router;
