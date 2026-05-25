import { body, ValidationChain } from 'express-validator'
import moment from 'moment'

export const validatePromotion = (): ValidationChain[] => [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Tiêu đề không được để trống')
    .isLength({ min: 3, max: 100 })
    .withMessage('Tiêu đề phải từ 3 đến 100 ký tự'),

  body('discount')
    .notEmpty()
    .withMessage('Giảm giá không được để trống')
    .isFloat({ min: 0, max: 100 })
    .withMessage('Giảm giá phải từ 0 đến 100'),

  body('startDate')
    .notEmpty()
    .withMessage('Ngày bắt đầu không được để trống')
    .custom((value) => {
      if (!moment(value, 'DD/MM/YYYY', true).isValid()) {
        throw new Error('Ngày bắt đầu phải đúng định dạng DD/MM/YYYY và là ngày hợp lệ')
      }
      return true
    }),

  body('endDate')
    .notEmpty()
    .withMessage('Ngày kết thúc không được để trống')
    .custom((value) => {
      if (!moment(value, 'DD/MM/YYYY', true).isValid()) {
        throw new Error('Ngày kết thúc phải đúng định dạng DD/MM/YYYY và là ngày hợp lệ')
      }
      return true
    })
    .custom((value, { req }) => {
      const startDate = moment(req.body.startDate, 'DD/MM/YYYY')
      const endDate = moment(value, 'DD/MM/YYYY')
      if (endDate.isBefore(startDate)) {
        throw new Error('Ngày kết thúc phải sau ngày bắt đầu')
      }
      return true
    }),

  body('content')
    .trim()
    .notEmpty()
    .withMessage('Nội dung không được để trống')
]
