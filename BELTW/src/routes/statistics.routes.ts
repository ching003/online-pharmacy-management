import { Router } from 'express';
import { StatisticsController } from '../controllers/statistics.controller';
import { authentication, isAdmin } from '../middlewares/auth.middleware';

const router = Router();

// Statistics routes
// router.get('/orders',isAdmin, authentication, StatisticsController.getOrderStatistics);
// router.get('/top-selling', authentication, StatisticsController.getTopSellingMedicines);
// router.get('/daily-sales', authentication, StatisticsController.getDailySales);
// router.get('/complete', authentication, StatisticsController.getCompleteStatistics);
// router.get('/category', authentication, StatisticsController.getCategoryStatistics);

export default router; 