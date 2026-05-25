import { Router } from 'express'
import { CartController } from '~/controllers/cart.controller'
import { createCartValidation, updateCartValidation } from '~/middlewares/cart.validation'
import { handleValidationErrors } from '~/middlewares/validation'

const router = Router()

router.post('/add', createCartValidation(), handleValidationErrors, CartController.createCart),
  router.get('/', CartController.getAllCartByUserId)
router.put('/update/:id', updateCartValidation(), handleValidationErrors, CartController.updateCart)
router.delete('/delete/:id', CartController.deleteCart)

export default router 