import { OrderDetail } from '../models/OrderDetail';
import { Medicine } from '../models/Medicine';
import { Order } from '../models/Order';
import { sequelize } from '../config/database';

export class OrderDetailService {
  static async createOrderDetail(orderDetailData: any) {
    const transaction = await sequelize.transaction();

    try {
      const orderDetail = await OrderDetail.create(orderDetailData, { transaction });

      // Update medicine stock
      const medicine = await Medicine.findByPk(orderDetailData.medicineId);
      if (!medicine) {
        throw new Error('Medicine not found');
      }

      if (medicine.stock < orderDetailData.quantity) {
        throw new Error('Insufficient medicine stock');
      }

      await medicine.update({
        stock: medicine.stock - orderDetailData.quantity
      }, { transaction });

      await transaction.commit();
      return orderDetail;
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  static async getOrderDetailById(id: string) {
    return await OrderDetail.findByPk(id, {
      include: [{
        model: Medicine,
        attributes: ['name', 'price', 'description']
      }]
    });
  }

  static async getOrderDetailsByOrderId(orderId: string) {
    return await OrderDetail.findAll({
      where: { orderId },
      include: [{
        model: Medicine,
        attributes: ['name', 'price', 'description']
      }]
    });
  }

  static async updateOrderDetail(id: string, updateData: any) {
    const transaction = await sequelize.transaction();

    try {
      const orderDetail = await OrderDetail.findByPk(id);
      if (!orderDetail) {
        throw new Error('Order detail not found');
      }

      // If quantity is being updated, adjust medicine stock
      if (updateData.quantity && updateData.quantity !== orderDetail.quantity) {
        const medicine = await Medicine.findByPk(orderDetail.medicineId);
        if (!medicine) {
          throw new Error('Medicine not found');
        }

        const quantityDifference = orderDetail.quantity - updateData.quantity;
        const newStock = medicine.stock + quantityDifference;

        if (newStock < 0) {
          throw new Error('Insufficient medicine stock');
        }

        await medicine.update({
          stock: newStock
        }, { transaction });
      }

      await orderDetail.update(updateData, { transaction });
      await transaction.commit();

      return await this.getOrderDetailById(id);
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  static async deleteOrderDetail(id: string) {
    const transaction = await sequelize.transaction();

    try {
      const orderDetail = await OrderDetail.findByPk(id);
      if (!orderDetail) {
        throw new Error('Order detail not found');
      }

      // Restore medicine stock
      const medicine = await Medicine.findByPk(orderDetail.medicineId);
      if (!medicine) {
        throw new Error('Medicine not found');
      }

      await medicine.update({
        stock: medicine.stock + orderDetail.quantity
      }, { transaction });

      await orderDetail.destroy({ transaction });
      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  }

  static async getAllOrderDetails() {
    return await OrderDetail.findAll({
      include: [{
        model: Medicine,
        attributes: ['name', 'price', 'description']
      }]
    });
  }
} 