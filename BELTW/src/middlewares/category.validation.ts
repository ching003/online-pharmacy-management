import { body, ValidationChain } from 'express-validator'

export const validateCreateCategory = (): ValidationChain[] => [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Tên danh mục không được để trống'),

  body('description')
    .trim()
    .notEmpty()
    .withMessage('Mô tả không được để trống')
]


