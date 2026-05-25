import { Request, Response } from 'express'
import { CartService } from '~/services/cart.service'
import { apiResponse } from '~/utils/apiResponse'
import { HttpStatus } from '~/utils/httpStatus'
import { CreateCart, UpdateCart } from '~/type/cart.type'

/**
 * @swagger
 * tags:
 *   name: Cart
 *   description: API giỏ hàng
 */

export class CartController {
  /**
   * @swagger
   * /api/cart/add:
   *   post:
   *     tags:
   *       - Cart
   *     summary: Thêm sản phẩm vào giỏ hàng
   *     description: Thêm sản phẩm vào giỏ hàng của người dùng
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               medicineId:
   *                 type: string
   *               quantity:
   *                 type: integer
   *               selected:
   *                 type: boolean
   *     responses:
   *       201:
   *         description: Thêm vào giỏ hàng thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async createCart(req: Request, res: Response) {
    try {
      const userId = req.user?.id
      const body: CreateCart = req.body
      const cart = await CartService.createCart(body, userId)
      res.status(HttpStatus.CREATED).json(apiResponse(HttpStatus.CREATED, 'Thêm vào giỏ hàng thành công', cart))
    } catch (error: any) {
      res.status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/cart:
   *   get:
   *     tags:
   *       - Cart
   *     summary: Lấy danh sách giỏ hàng
   *     description: Lấy danh sách giỏ hàng của người dùng với phân trang và sắp xếp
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
   *         description: Danh sách giỏ hàng được lấy thành công
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getAllCartByUserId(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, sort = 'createdAt', order = 'DESC' } = req.query
      const result = await CartService.getAllCartByUserId(
        Number(page),
        Number(limit),
        String(sort),
        String(order),
        req.user
      )
      res.status(HttpStatus.OK).json(apiResponse(HttpStatus.OK, 'Lấy giỏ hàng thành công', result))
    } catch (error: any) {
      res.status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/cart/update/{id}:
   *   put:
   *     tags:
   *       - Cart
   *     summary: Cập nhật giỏ hàng
   *     description: Cập nhật số lượng hoặc trạng thái chọn của sản phẩm trong giỏ hàng
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID của giỏ hàng
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               quantity:
   *                 type: integer
   *                 description: Số lượng thuốc (0 để xóa khỏi giỏ hàng)
   *               selected:
   *                 type: boolean
   *                 description: Trạng thái chọn
   *     responses:
   *       200:
   *         description: Cập nhật giỏ hàng thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       404:
   *         description: Không tìm thấy giỏ hàng
   *       500:
   *         description: Lỗi máy chủ
   */
  static async updateCart(req: Request, res: Response) {
    try {
      const { id } = req.params
      const body: UpdateCart = req.body
      const cart = await CartService.updateCart(id, body)
      res.status(HttpStatus.OK).json(apiResponse(HttpStatus.OK, 'Cập nhật giỏ hàng thành công', cart))
    } catch (error: any) {
      res.status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/cart/delete/{id}:
   *   delete:
   *     tags:
   *       - Cart
   *     summary: Xóa sản phẩm khỏi giỏ hàng
   *     description: Xóa một sản phẩm khỏi giỏ hàng
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID của giỏ hàng
   *     responses:
   *       200:
   *         description: Xóa giỏ hàng thành công
   *       404:
   *         description: Không tìm thấy giỏ hàng
   *       500:
   *         description: Lỗi máy chủ
   */
  static async deleteCart(req: Request, res: Response) {
    try {
      const { id } = req.params
      await CartService.deleteCart(id)
      res.status(HttpStatus.OK).json(apiResponse(HttpStatus.OK, 'Xóa giỏ hàng thành công', null))
    } catch (error: any) {
      res.status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
}
