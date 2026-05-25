import { Order } from '../models/Order';
import { OrderDetail } from '../models/OrderDetail';
import { Medicine } from '../models/Medicine';
import { sequelize } from '../config/database';

export class OrderService {
  async createOrder(orderData: any) {
    const { userId, discount, totalPrice, discountAmount, orderDetails } = orderData;

    // Start a transaction
    const transaction = await sequelize.transaction();

    try {
      // Create the order
      const order = await Order.create({
        userId,
        discount,
        totalPrice,
        discountAmount
      }, { transaction });

      // Create order details and update medicine quantities
      if (orderDetails && orderDetails.length > 0) {
        await Promise.all(
          orderDetails.map(async (detail: any) => {
            // Create order detail
            await OrderDetail.create({
              orderId: order.id,
              medicineId: detail.medicineId,
              quantity: detail.quantity,
              selected: detail.selected
            }, { transaction });

            // Update medicine quantity
            await Medicine.decrement('quantity', {
              by: detail.quantity,
              where: { id: detail.medicineId },
              transaction
            });
          })
        );
      }

      // Commit the transaction
      await transaction.commit();

      // Return the created order with details
      return await Order.findByPk(order.id, {
        include: [OrderDetail],
        transaction
      });
    } catch (error) {
      // Rollback the transaction in case of error
      await transaction.rollback();
      throw error;
    }
  }

  async getOrderById(id: string) {
    return await Order.findByPk(id, {
      include: [OrderDetail]
    });
  }

  async getOrdersByUserId(userId: string) {
    return await Order.findAll({
      where: { userId },
      include: [OrderDetail]
    });
  }

  async updateOrder(id: string, updateData: any) {
    const order = await Order.findByPk(id);
    if (!order) {
      throw new Error('Order not found');
    }

    return await order.update(updateData);
  }

  async deleteOrder(id: string) {
    const order = await Order.findByPk(id);
    if (!order) {
      throw new Error('Order not found');
    }

    await order.destroy();
    return true;
  }

  async getAllOrders() {
    return await Order.findAll({
      include: [OrderDetail]
    });
  }
} 