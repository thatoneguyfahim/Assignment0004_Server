import { Request, Response } from "express";
import { orderService } from "./order.service";


const createOrder = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { items, shippingAddress, phoneNumber } = req.body;

    const order = await orderService.createOrder(
      user.id,
      items,
      shippingAddress,
      phoneNumber
    );

    return res.status(201).json(order);
  } catch (error: any) {
    console.error("Create order error:", error);
    return res.status(500).json({ error: error.message || "Failed to create order" });
  }
};

const getOrders = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const orders = await orderService.getOrders(user.id);
    return res.status(200).json(orders);
  } catch (error: any) {
    console.error("Get user orders error:", error);
    return res.status(500).json({ error: error.message || "Failed to fetch orders" });
  }
};

const getOrderById = async (req: Request, res: Response) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ error: "Unauthorized" });

    const { orderId } = req.params;

    const order = await orderService.getOrderById(orderId, user.id);

    return res.status(200).json(order);
  } catch (error: any) {
    console.error("error:", error);
    return res.status(404).json({ error: error.message || "Order not found" });
  }
};

export const orderController = {
    createOrder,
    getOrders,
    getOrderById
}