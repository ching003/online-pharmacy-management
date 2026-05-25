import { Order } from '../models/Order';
import { OrderDetail } from '../models/OrderDetail';
import { Medicine } from '../models/Medicine';
import { Op } from 'sequelize';
import { sequelize } from '../config/database';
import { literal } from 'sequelize';
import { Category } from '../models/Category';

export class StatisticsService {
  static async getOrderStatistics(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({
      where: whereClause,
      include: [{
        model: OrderDetail,
        include: [{
          model: Medicine,
          attributes: ['name', 'price']
        }]
      }]
    });

    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.totalAmount, 0);
    const totalDiscounts = orders.reduce((sum: number, order: any) => sum + (order.discount || 0), 0);

    return {
      totalOrders,
      totalRevenue,
      totalDiscounts,
      averageOrderValue: totalOrders > 0 ? totalRevenue / totalOrders : 0
    };
  }

  static async getTopSellingMedicines(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orderDetails = await OrderDetail.findAll({
      where: whereClause,
      include: [{
        model: Medicine,
        attributes: ['name', 'price']
      }],
      attributes: [
        'medicineId',
        [sequelize.fn('SUM', sequelize.col('quantity')), 'totalQuantity'],
        [sequelize.fn('SUM', sequelize.literal('quantity * price')), 'totalRevenue']
      ],
      group: ['medicineId', 'Medicine.id'],
      order: [[sequelize.literal('totalQuantity'), 'DESC']],
      limit: 10
    });

    return orderDetails.map((detail: any) => ({
      medicineId: detail.medicineId,
      name: detail.Medicine.name,
      totalQuantity: detail.getDataValue('totalQuantity'),
      totalRevenue: detail.getDataValue('totalRevenue')
    }));
  }

  static async getDailySales(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({
      where: whereClause,
      attributes: [
        [sequelize.fn('DATE', sequelize.col('createdAt')), 'date'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalRevenue']
      ],
      group: [sequelize.fn('DATE', sequelize.col('createdAt'))],
      order: [[sequelize.fn('DATE', sequelize.col('createdAt')), 'ASC']]
    });

    return orders.map((order: any) => ({
      date: order.getDataValue('date'),
      orderCount: order.getDataValue('orderCount'),
      totalRevenue: order.getDataValue('totalRevenue')
    }));
  }

  static async getCompleteStatistics(startDate?: string, endDate?: string) {
    const [orderStats, topSelling, dailySales] = await Promise.all([
      this.getOrderStatistics(startDate, endDate),
      this.getTopSellingMedicines(startDate, endDate),
      this.getDailySales(startDate, endDate)
    ]);

    return {
      orderStatistics: orderStats,
      topSellingMedicines: topSelling,
      dailySales: dailySales
    };
  }

  static async getCategoryStatistics(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const categories = await Category.findAll({
      include: [{
        model: Medicine,
        include: [{
          model: OrderDetail,
          where: whereClause,
          required: false
        }]
      }]
    });

    return categories.map(category => ({
      categoryId: category.id,
      name: category.name,
      totalSales: category.medicine?.reduce((sum: number, medicine: any) => {
        return sum + medicine.orderDetails?.reduce((detailSum: number, detail: any) => {
          return detailSum + (detail.quantity * detail.price);
        }, 0) || 0;
      }, 0) || 0,
      totalQuantity: category.medicine?.reduce((sum: number, medicine: any) => {
        return sum + medicine.orderDetails?.reduce((detailSum: number, detail: any) => {
          return detailSum + detail.quantity;
        }, 0) || 0;
      }, 0) || 0
    }));
  }

  static async getInventoryStatistics() {
    const medicines = await Medicine.findAll({
      attributes: [
        'id',
        'name',
        'quantity',
        'price',
        [sequelize.literal('quantity * price'), 'totalValue']
      ]
    });

    const totalInventoryValue = medicines.reduce((sum: number, medicine: any) => {
      return sum + (medicine.quantity * medicine.price);
    }, 0);

    const lowStockMedicines = medicines.filter((medicine: any) => medicine.quantity < 10);

    return {
      totalMedicines: medicines.length,
      totalInventoryValue,
      lowStockCount: lowStockMedicines.length,
      lowStockMedicines: lowStockMedicines.map((medicine: any) => ({
        id: medicine.id,
        name: medicine.name,
        quantity: medicine.quantity,
        price: medicine.price
      }))
    };
  }

  static async getCustomerLoyaltyStatistics(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({
      where: whereClause,
      attributes: [
        'userId',
        [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalSpent']
      ],
      group: ['userId'],
      order: [[sequelize.literal('totalSpent'), 'DESC']],
      limit: 10
    });

    return orders.map((order: any) => ({
      userId: order.userId,
      orderCount: order.getDataValue('orderCount'),
      totalSpent: order.getDataValue('totalSpent')
    }));
  }

  static async getSalesTrendAnalysis(timeFrame: 'daily' | 'weekly' | 'monthly' | 'yearly') {
    let groupBy: string;
    let dateFormat: string;

    switch (timeFrame) {
      case 'daily':
        groupBy = 'DATE(createdAt)';
        dateFormat = '%Y-%m-%d';
        break;
      case 'weekly':
        groupBy = 'YEARWEEK(createdAt)';
        dateFormat = '%Y-%u';
        break;
      case 'monthly':
        groupBy = 'DATE_FORMAT(createdAt, "%Y-%m")';
        dateFormat = '%Y-%m';
        break;
      case 'yearly':
        groupBy = 'YEAR(createdAt)';
        dateFormat = '%Y';
        break;
      default:
        throw new Error('Invalid time frame');
    }

    const salesData = await Order.findAll({
      attributes: [
        [sequelize.fn('DATE_FORMAT', sequelize.col('createdAt'), dateFormat), 'period'],
        [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalRevenue'],
        [sequelize.fn('AVG', sequelize.col('totalAmount')), 'averageOrderValue']
      ],
      // group: [sequelize.literal(groupBy)],
      order: [[sequelize.literal('period'), 'ASC']]
    });

    return salesData.map((data: any) => ({
      period: data.getDataValue('period'),
      orderCount: data.getDataValue('orderCount'),
      totalRevenue: data.getDataValue('totalRevenue'),
      averageOrderValue: data.getDataValue('averageOrderValue')
    }));
  }

  static async getPromotionEffectiveness(startDate?: string, endDate?: string) {
    const whereClause: any = {};
    if (startDate && endDate) {
      whereClause.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const orders = await Order.findAll({
      where: whereClause,
      attributes: [
        'promotionId',
        [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalRevenue'],
        [sequelize.fn('SUM', sequelize.col('discount')), 'totalDiscount']
      ],
      group: ['promotionId']
    });

    return orders.map((order: any) => ({
      promotionId: order.promotionId,
      orderCount: order.getDataValue('orderCount'),
      totalRevenue: order.getDataValue('totalRevenue'),
      totalDiscount: order.getDataValue('totalDiscount'),
      discountRate: order.getDataValue('totalDiscount') / order.getDataValue('totalRevenue') * 100
    }));
  }

  static async getGeographicDistribution() {
    const orders = await Order.findAll({
      attributes: [
        'shippingAddress',
        [sequelize.fn('COUNT', sequelize.col('id')), 'orderCount'],
        [sequelize.fn('SUM', sequelize.col('totalAmount')), 'totalRevenue']
      ],
      group: ['shippingAddress'],
      order: [[literal('orderCount'), 'DESC']]
    });

    return orders.map((order: any) => ({
      location: order.shippingAddress,
      orderCount: order.getDataValue('orderCount'),
      totalRevenue: order.getDataValue('totalRevenue')
    }));
  }
} 