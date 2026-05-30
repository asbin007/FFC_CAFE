import express, { Application, Request, Response } from "express";
import cors from "cors";
import { connectDB } from "./database/connetion";

import menuRoute from "./route/menuRoute";
import orderRoute from "./route/orderRoute";
import tableRequestRoute from "./route/tableRequestRoute";
import reservationRoute from "./route/reservationRoute";
import reviewRoute from "./route/reviewRoute";
import tableRoute from "./route/tableRoute";

const app: Application = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect database
connectDB();

// Health check
app.get("/", (req: Request, res: Response) => {
  res.json({ message: "🍵 FFC Cafe API is running" });
});

// Routes
app.use("/api/menu", menuRoute);
app.use("/api/orders", orderRoute);
app.use("/api/table-request", tableRequestRoute);
app.use("/api/reservations", reservationRoute);
app.use("/api/reviews", reviewRoute);
app.use("/api/tables", tableRoute);

export default app;
