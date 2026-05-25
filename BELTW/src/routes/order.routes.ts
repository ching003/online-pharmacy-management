import { Router } from 'express';
import { OrderController } from '../controllers/OrderController';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();
const orderController = new OrderController();

// Apply auth middleware to all routes
router.use(authMiddleware);

// Order routes
router.post('/', orderController.create);
router.get('/', orderController.getAll);
router.get('/:id', orderController.getById);
router.get('/user/:userId', orderController.getByUserId);
router.put('/:id', orderController.update);
router.delete('/:id', orderController.delete);


export default router; 