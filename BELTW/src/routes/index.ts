import { Router } from 'express'
import userRoutes from './user.routes'
import authRoutes from './auth.routes'
import medicineRoutes from './medicine.routes'
import categoryRoutes from './category.routes'
import promotionRoutes from './promotion.routes'

const router = Router()

router.use('/users', userRoutes)
router.use('/auth', authRoutes)
router.use('/medicine', medicineRoutes)
router.use('/category', categoryRoutes)
router.use('/promotion', promotionRoutes)

export default router
