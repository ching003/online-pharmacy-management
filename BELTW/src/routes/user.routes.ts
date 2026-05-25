import { Router } from 'express'
import { UserController } from '../controllers/user.controllers'
import { authentication, isAdmin } from '~/middlewares/auth.middleware'
import { validateUpdatUser } from '~/middlewares/user.validation'
import { handleValidationErrors } from '~/middlewares/validation'

const router = Router()

router.get('/', authentication, isAdmin, UserController.handleGetAllUsers)
router.get('/:id', authentication, isAdmin, UserController.getUserById)
router.put(
  '/update-by-self',
  authentication,
  validateUpdatUser(),
  handleValidationErrors,
  UserController.handleUpdateUserBySelf
)
router.delete('/delete/:id', authentication, isAdmin, UserController.handleDeleteUser)

export default router
