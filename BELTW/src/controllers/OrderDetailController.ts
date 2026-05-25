import { Request, Response } from 'express';
import { OrderDetailService } from '../services/OrderDetailService';
import { apiResponse } from '../utils/apiResponse';
import { HttpStatus } from '../utils/httpStatus';

export class OrderDetailController {
  static async create(req: Request, res: Response) {
    try {
      const orderDetail = await OrderDetailService.createOrderDetail(req.body);
      return res.status(201).json(apiResponse(HttpStatus.CREATED, 'Create order detail successfully', orderDetail));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const orderDetail = await OrderDetailService.getOrderDetailById(id);

      if (!orderDetail) {
        return res.status(404).json(apiResponse(HttpStatus.NOT_FOUND, 'Order detail not found', null, true));
      }

      return res.json(apiResponse(HttpStatus.OK, 'Get order detail successfully', orderDetail));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getByOrderId(req: Request, res: Response) {
    try {
      const { orderId } = req.params;
      const orderDetails = await OrderDetailService.getOrderDetailsByOrderId(orderId);
      return res.json(apiResponse(HttpStatus.OK, 'Get order details successfully', orderDetails));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const orderDetail = await OrderDetailService.updateOrderDetail(id, req.body);
      return res.json(apiResponse(HttpStatus.OK, 'Update order detail successfully', orderDetail));
    } catch (error: any) {
      if (error.message === 'Order detail not found') {
        return res.status(404).json(apiResponse(HttpStatus.NOT_FOUND, error.message, null, true));
      }
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await OrderDetailService.deleteOrderDetail(id);
      return res.status(204).send();
    } catch (error: any) {
      if (error.message === 'Order detail not found') {
        return res.status(404).json(apiResponse(HttpStatus.NOT_FOUND, error.message, null, true));
      }
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const orderDetails = await OrderDetailService.getAllOrderDetails();
      return res.json(apiResponse(HttpStatus.OK, 'Get all order details successfully', orderDetails));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }
} 