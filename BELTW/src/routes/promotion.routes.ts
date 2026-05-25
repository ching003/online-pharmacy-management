import { Router } from 'express'
import { PromotionController } from '~/controllers/promotion.controller'
import { authentication, isAdmin } from '~/middlewares/auth.middleware'
import upload from '~/middlewares/upload.middleware'
import { validatePromotion } from '~/middlewares/promotion.validation'
import { handleValidationErrors } from '~/middlewares/validation'

const router = Router()

// Public routes
router.get('/', PromotionController.getAllPromotions)
router.get('/:id', PromotionController.getPromotionById)

// Protected routes (Admin only)
router.post('/add', authentication, isAdmin, upload.single('file'), validatePromotion(), handleValidationErrors, PromotionController.createPromotion)
router.put('/update/:id', authentication, isAdmin, upload.single('file'), validatePromotion(), handleValidationErrors, PromotionController.updatePromotion)
router.delete('/delete/:id', authentication, isAdmin, PromotionController.deletePromotion)

export default router