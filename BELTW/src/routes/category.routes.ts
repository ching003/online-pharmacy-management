import { Router } from 'express'
import { CategoryController } from '~/controllers/category.controller'
import { authentication, isAdmin } from '~/middlewares/auth.middleware'
import { validateCreateCategory } from '~/middlewares/category.validation'
import { handleValidationErrors } from '~/middlewares/validation'
const router = Router()

router.get('/', CategoryController.getAllCategories)
router.get('/:id', CategoryController.getCategoryById)

router.post('/add', authentication, isAdmin, validateCreateCategory(), handleValidationErrors, CategoryController.createCategory)
router.put('/update/:id', authentication, isAdmin, validateCreateCategory(), handleValidationErrors, CategoryController.updateCategory)
router.delete('/delete/:id', authentication, isAdmin, CategoryController.deleteCategory)

export default router 