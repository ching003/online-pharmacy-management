import { Request, Response, NextFunction } from 'express'
import { validationResult } from 'express-validator'
import { apiResponse } from '~/utils/apiResponse'
import { HttpStatus } from '~/utils/httpStatus'

export const validateRequest = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    res
      .status(HttpStatus.BAD_REQUEST)
      .json(apiResponse(HttpStatus.BAD_REQUEST, errors.array()[0].msg, null, true))
    return
  }
  next()
} 