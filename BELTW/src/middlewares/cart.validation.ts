import { body, ValidationChain } from 'express-validator'
export const createCartValidation = (): ValidationChain[] => [
  body('medicineId')
    .notEmpty()
    .withMessage('ID thuốc không được để trống')
    .isUUID()
    .withMessage('ID thuốc không hợp lệ'),
  body('quantity')
    .notEmpty()
    .withMessage('Số lượng không được để trống')
    .isInt({ min: 1 })
    .withMessage('Số lượng phải lớn hơn 0'),
  body('selected')
    .optional()
    .isBoolean()
    .withMessage('Trạng thái chọn phải là boolean')
]

export const updateCartValidation = (): ValidationChain[] => [
  body('quantity')
    .optional()
    .isInt()
    .withMessage('Số lượng phải lớn hơn 0'),
  body('selected')
    .optional()
    .isBoolean()
    .withMessage('Trạng thái chọn phải là boolean')
]