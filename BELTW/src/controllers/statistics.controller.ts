import { Request, Response } from 'express';
import { StatisticsService } from '../services/statistics.service';
import { apiResponse } from '../utils/apiResponse';
import { HttpStatus } from '../utils/httpStatus';

export class StatisticsController {
  static async getOrderStatistics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await StatisticsService.getOrderStatistics(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get order statistics successfully', statistics));
    } catch (error: any) {
      return res.json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getTopSellingMedicines(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const medicines = await StatisticsService.getTopSellingMedicines(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get top selling medicines successfully', medicines));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getDailySales(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const sales = await StatisticsService.getDailySales(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get daily sales successfully', sales));
    } catch (error: any) {
      return res.json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getCompleteStatistics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await StatisticsService.getCompleteStatistics(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get complete statistics successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getCategoryStatistics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await StatisticsService.getCategoryStatistics(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get category statistics successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getInventoryStatistics(req: Request, res: Response) {
    try {
      const statistics = await StatisticsService.getInventoryStatistics();
      return res.json(apiResponse(HttpStatus.OK, 'Get inventory statistics successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getCustomerLoyaltyStatistics(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await StatisticsService.getCustomerLoyaltyStatistics(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get customer loyalty statistics successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getSalesTrendAnalysis(req: Request, res: Response) {
    try {
      const { timeFrame } = req.query;
      if (!timeFrame || !['daily', 'weekly', 'monthly', 'yearly'].includes(timeFrame as string)) {
        return res.status(400).json(apiResponse(HttpStatus.BAD_REQUEST, 'Invalid time frame', null, true));
      }
      const statistics = await StatisticsService.getSalesTrendAnalysis(timeFrame as 'daily' | 'weekly' | 'monthly' | 'yearly');
      return res.json(apiResponse(HttpStatus.OK, 'Get sales trend analysis successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getPromotionEffectiveness(req: Request, res: Response) {
    try {
      const { startDate, endDate } = req.query;
      const statistics = await StatisticsService.getPromotionEffectiveness(
        startDate as string,
        endDate as string
      );
      return res.json(apiResponse(HttpStatus.OK, 'Get promotion effectiveness successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }

  static async getGeographicDistribution(req: Request, res: Response) {
    try {
      const statistics = await StatisticsService.getGeographicDistribution();
      return res.json(apiResponse(HttpStatus.OK, 'Get geographic distribution successfully', statistics));
    } catch (error: any) {
      return res.status(500).json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true));
    }
  }
} 