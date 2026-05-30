import { Router } from "express";
import reservationController from "../controller/reservationController";

const router = Router();

router.post("/", reservationController.createReservation);
router.get("/", reservationController.getAllReservations);
router.patch("/:id", reservationController.updateReservation);
router.delete("/:id", reservationController.deleteReservation);

export default router;
