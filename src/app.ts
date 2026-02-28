// src/app.ts
import express, { Request, Response } from "express";
import cors from "cors";
import { medicineRouter } from "./modules/medicine/medicine.router";
import { categoryRouter } from "./modules/category/category.route";
import { orderRouter } from "./modules/orders/order.router";
import { adminRouter } from "./modules/Admin/admin.router";
import { AuthRoutes } from "./modules/auth/auth.router";

const app = express();

app.use(cors({
  origin: process.env.APP_URL || "http://localhost:5000",
  credentials: true,
}));
app.use(express.json());



// API routes
app.use("/api/auth", AuthRoutes);
app.use("/api/medicines", medicineRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/orders", orderRouter);
app.use("/api/admin", adminRouter);

app.get("/", (req: Request, res: Response) => {
  res.send("Hello Server 5000");
});

export default app;