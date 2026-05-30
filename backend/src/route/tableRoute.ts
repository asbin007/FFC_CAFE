import { Router } from "express";
import tableController from "../controller/tableController";

const router = Router();

router.get("/", tableController.getAllTables);
router.post("/", tableController.createTable);
router.patch("/:id", tableController.updateTable);
router.delete("/:id", tableController.deleteTable);

export default router;
