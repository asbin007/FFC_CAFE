import { Router } from "express";
import orderController from "../controller/orderController";

const router = Router();

router.post("/", orderController.createOrder);
router.get("/", orderController.getAllOrders);
router.patch("/:id", orderController.updateOrderStatus);

export default router;
