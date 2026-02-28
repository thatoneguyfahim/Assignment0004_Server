import express, { NextFunction, Request, Response } from "express"
import auth, { UserRole } from "../../middlewares/auth"
import { orderController } from "./order.controller"

const router = express.Router()

router.post("/",auth(UserRole.CUSTOMER), orderController.createOrder)

router.get("/my-orders", auth(UserRole.CUSTOMER), orderController.getOrders)

router.get("/:orderId", auth(UserRole.CUSTOMER), orderController.getOrders)

export const orderRouter = router