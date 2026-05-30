import { Request, Response } from "express";
import Order from "../database/model/Order";
import OrderItem from "../database/model/OrderItem";
import Menu from "../database/model/Menu";

interface IncomingOrderItem {
  menuId: number;
  quantity: number;
}

class OrderController {
  async createOrder(req: Request, res: Response): Promise<void> {
    try {
      const { tableNumber, items } = req.body as {
        tableNumber: number;
        items: IncomingOrderItem[];
      };

      if (!tableNumber || !items || items.length === 0) {
        res.status(400).json({ message: "tableNumber and items are required" });
        return;
      }

      // Calculate total price from DB
      const menuIds = items.map((i) => i.menuId);
      const menus = await Menu.findAll({ where: { id: menuIds } });

      let totalPrice = 0;
      for (const item of items) {
        const menu = menus.find((m) => m.id === item.menuId);
        if (menu) totalPrice += menu.price * item.quantity;
      }

      const order = await Order.create({ tableNumber, totalPrice });

      const orderItems = items.map((i) => ({
        orderId: order.id,
        menuId: i.menuId,
        quantity: i.quantity,
      }));
      await OrderItem.bulkCreate(orderItems);

      res.status(201).json({ message: "Order placed successfully", data: order });
    } catch (error) {
      res.status(500).json({ message: "Failed to create order", error });
    }
  }

  async getAllOrders(req: Request, res: Response): Promise<void> {
    try {
      const { tableNumber } = req.query;
      const where: Record<string, unknown> = {};
      if (tableNumber) where.tableNumber = Number(tableNumber);

      const orders = await Order.findAll({
        where,
        include: [
          {
            model: OrderItem,
            as: "items",
            include: [{ model: Menu, as: "menu" }],
          },
        ],
        order: [["createdAt", "DESC"]],
      });
      res.status(200).json({ message: "Orders fetched", data: orders });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch orders", error });
    }
  }

  async updateOrderStatus(req: Request, res: Response): Promise<void> {
    try {
      const id = String(req.params.id);
      const { status } = req.body;

      const order = await Order.findByPk(id);
      if (!order) {
        res.status(404).json({ message: "Order not found" });
        return;
      }

      await order.update({ status });
      res.status(200).json({ message: "Order status updated", data: order });
    } catch (error) {
      res.status(500).json({ message: "Failed to update order", error });
    }
  }
}

export default new OrderController();
