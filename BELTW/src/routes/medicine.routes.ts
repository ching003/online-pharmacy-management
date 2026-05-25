import { Router } from 'express'
import upload from '~/middlewares/upload.middleware'
import { MedicineController } from '~/controllers/medicine.controllers'
import { authentication, isAdmin } from '~/middlewares/auth.middleware'

const router = Router()

router.post('/add', authentication, isAdmin, upload.single('file'), MedicineController.createMedicine)
router.get('/', MedicineController.getAllMedicine)
router.get('/:id', MedicineController.getMedicineById)
router.put('/update/:id', authentication, isAdmin, upload.single('file'), MedicineController.updateMedicine)
router.delete('/delete/:id', authentication, isAdmin, MedicineController.deleteMedicine)

export default router
