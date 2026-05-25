import { Request, Response } from 'express';
import { OrderService } from '../services/OrderService';

export class OrderController {
  private orderService: OrderService;

  constructor() {
    this.orderService = new OrderService();
  }

  // Create new order
  async create(req: Request, res: Response) {
    try {
      const order = await this.orderService.createOrder(req.body);
      return res.status(201).json(order);
    } catch (error: any) {
      return res.status(500).json({ error: 'Failed to create order' });
    }
  }

  // Get all orders
  async getAll(req: Request, res: Response) {
    try {
      const orders = await this.orderService.getAllOrders();
      return res.json(orders);
    } catch (error: any) {
      return res.status(500).json({ error: 'Failed to fetch orders' });
    }
  }

  // Get order by ID
  async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await this.orderService.getOrderById(id);

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      return res.json(order);
    } catch (error: any) {
      return res.status(500).json({ error: 'Failed to fetch order' });
    }
  }

  // Get orders by user ID
  async getByUserId(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const orders = await this.orderService.getOrdersByUserId(userId);
      return res.json(orders);
    } catch (error: any) {
      return res.status(500).json({ error: 'Failed to fetch user orders' });
    }
  }

  // Update order
  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await this.orderService.updateOrder(id, req.body);
      return res.json(order);
    } catch (error: any) {
      if (error.message === 'Order not found') {
        return res.status(404).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Failed to update order' });
    }
  }

  // Delete order
  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await this.orderService.deleteOrder(id);
      return res.status(204).send();
    } catch (error: any) {
      if (error.message === 'Order not found') {
        return res.status(404).json({ error: error.message });
      }
      return res.status(500).json({ error: 'Failed to delete order' });
    }
  }

  // Get statistics
  async getStatistics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await this.orderService.getStatistics(
        startDate as string,
        endDate as string
      );
      return res.json(statistics);
    } catch (error: any) {
      return res.status(500).json({ error: 'Failed to fetch statistics' });
    }
  }
} 