import { prisma } from "../../lib/prisma";


interface OrderItemInput {
    medicineId: string;
    quantity: number;
}

const createOrder = async (
    userId: string,
    items: OrderItemInput[],
    shippingAddress: string,
    phoneNumber: string
) => {
    if (!items || items.length === 0) {
        throw new Error("No items provided");
    }

    const medicineIds = items.map((i) => i.medicineId);
    const medicines = await prisma.medicine.findMany({
        where: { id: { in: medicineIds } },
        select: { id: true, name: true, price: true }
    });

    const orderItemsSnapshot = items.map((item) => {
        const medicine = medicines.find((m) => m.id === item.medicineId)!;
        return {
            medicineId: medicine.id,
            medicineName: medicine.name,
            quantity: item.quantity,
            price: parseFloat(medicine.price)
        };
    });

    const totalAmount = orderItemsSnapshot.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const order = await prisma.order.create({
        data: {
            userId,
            items: orderItemsSnapshot,
            totalAmount,
            shippingAddress,
            phoneNumber
        }
    });

    return order;
};

const getOrders = async (userId: string) => {
  const orders = await prisma.order.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" }
  });

  return orders;
};

const getOrderById = async (orderId: any, userId: string) => {
  const order = await prisma.order.findFirst({
    where: {
      id: orderId,
      userId: userId
    }
  });

  if (!order) {
    throw new Error("Order not found ");
  }

  return order;
};

export const orderService ={
    createOrder,
    getOrders,
    getOrderById
}