import { Router } from "express";
import tableRequestController from "../controller/tableRequestController";

const router = Router();

router.post("/", tableRequestController.createRequest);
router.get("/", tableRequestController.getAllRequests);
router.patch("/:id", tableRequestController.updateRequest);

export default router;
