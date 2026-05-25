import { Request, Response } from 'express'
import { PromotionService } from '~/services/promotion.service'
import { AddPromotionType } from '~/type/promotion.type'
import { apiResponse } from '~/utils/apiResponse'
import { HttpStatus } from '~/utils/httpStatus'

/**
 * @swagger
 * tags:
 *   name: Promotion
 *   description: API khuyến mãi
 */

export class PromotionController {
  /**
   * @swagger
   * /api/promotion/add:
   *   post:
   *     tags:
   *       - Promotion
   *     summary: Tạo mới khuyến mãi
   *     description: Tạo mới khuyến mãi
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               title:
   *                 type: string
   *               discount:
   *                 type: number
   *               startDate:
   *                 type: string
   *                 format: date
   *               endDate:
   *                 type: string
   *                 format: date
   *               content:
   *                 type: string
   *               file:
   *                 type: string
   *                 format: binary
   *     responses:
   *       201:
   *         description: Tạo mới khuyến mãi thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async createPromotion(req: Request, res: Response) {
    try {
      const body = req.body as AddPromotionType
      const file = req.file
      const result = await PromotionService.createPromotion(body, file)
      res.json(apiResponse(HttpStatus.CREATED, 'Tạo mới khuyến mãi thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/promotion:
   *   get:
   *     tags:
   *       - Promotion
   *     summary: Lấy danh sách khuyến mãi
   *     description: Lấy danh sách khuyến mãi với phân trang, tìm kiếm và sắp xếp
   *     parameters:
   *       - in: query
   *         name: page
   *         schema:
   *           type: integer
   *         description: Trang hiện tại
   *       - in: query
   *         name: limit
   *         schema:
   *           type: integer
   *         description: Số lượng mục trên mỗi trang
   *       - in: query
   *         name: search
   *         schema:
   *           type: string
   *         description: Từ khóa tìm kiếm
   *       - in: query
   *         name: sort
   *         schema:
   *           type: string
   *         description: Trường sắp xếp
   *       - in: query
   *         name: order
   *         schema:
   *           type: string
   *           enum: [ASC, DESC]
   *         description: Thứ tự sắp xếp
   *     responses:
   *       200:
   *         description: Danh sách khuyến mãi được lấy thành công
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getAllPromotions(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, search = '', sort = 'createdAt', order = 'DESC' } = req.query

      const result = await PromotionService.getAllPromotions(
        Number(page),
        Number(limit),
        String(search),
        String(sort),
        String(order)
      )
      res.json(apiResponse(HttpStatus.OK, 'Lấy danh sách khuyến mãi thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/promotion/{id}:
   *   get:
   *     tags:
   *       - Promotion
   *     summary: Lấy khuyến mãi cụ thể theo ID
   *     description: Lấy khuyến mãi cụ thể theo ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID khuyến mãi
   *     responses:
   *       200:
   *         description: Khuyến mãi được lấy thành công
   *       404:
   *         description: Khuyến mãi không tồn tại
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getPromotionById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const result = await PromotionService.getPromotionById(id)
      res.json(apiResponse(HttpStatus.OK, 'Lấy khuyến mãi thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/promotion/update/{id}:
   *   put:
   *     tags:
   *       - Promotion
   *     summary: Cập nhật khuyến mãi
   *     description: Cập nhật khuyến mãi
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID khuyến mãi
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               title:
   *                 type: string
   *               discount:
   *                 type: number
   *               startDate:
   *                 type: string
   *                 format: date
   *               endDate:
   *                 type: string
   *                 format: date
   *               content:
   *                 type: string
   *               file:
   *                 type: string
   *                 format: binary
   *                 description: Hình ảnh khuyến mãi (tùy chọn)
   *     responses:
   *       200:
   *         description: Khuyến mãi được cập nhật thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async updatePromotion(req: Request, res: Response) {
    try {
      const { id } = req.params
      const body = req.body as AddPromotionType
      const file = req.file
      const result = await PromotionService.updatePromotion(id, body, file)
      res.json(apiResponse(HttpStatus.OK, 'Cập nhật khuyến mãi thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/promotion/delete/{id}:
   *   delete:
   *     tags:
   *       - Promotion
   *     summary: Xóa khuyến mãi
   *     description: Xóa khuyến mãi
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID khuyến mãi
   *     responses:
   *       200:
   *         description: Khuyến mãi được xóa thành công
   *       400:
   *         description: Không tìm thấy khuyến mãi
   *       500:
   *         description: Lỗi máy chủ
   */
  static async deletePromotion(req: Request, res: Response) {
    try {
      const { id } = req.params
      await PromotionService.deletePromotion(id)
      res.status(HttpStatus.OK).json(apiResponse(HttpStatus.OK, 'Xóa khuyến mãi thành công', null))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
} 