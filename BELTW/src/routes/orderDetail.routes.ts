import { Router } from 'express';
import { OrderDetailController } from '../controllers/OrderDetailController';
import { authentication } from '../middlewares/auth.middleware';

const router = Router();

// Order detail routes
router.post('/', authentication, OrderDetailController.create.bind(OrderDetailController));
router.get('/', authentication, OrderDetailController.getAll.bind(OrderDetailController));
router.get('/:id', authentication, OrderDetailController.getById.bind(OrderDetailController));
router.get('/order/:orderId', authentication, OrderDetailController.getByOrderId.bind(OrderDetailController));
router.put('/:id', authentication, OrderDetailController.update.bind(OrderDetailController));
router.delete('/:id', authentication, OrderDetailController.delete.bind(OrderDetailController));

export default router; 