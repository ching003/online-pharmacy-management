import { Request, Response } from 'express'
import { CategoryService } from '~/services/category.service'
import { AddCategoryType } from '~/type/category.type'
import { apiResponse } from '~/utils/apiResponse'
import { HttpStatus } from '~/utils/httpStatus'

/**
 * @swagger
 * tags:
 *   name: Category
 *   description: API danh mục thuốc
 */

export class CategoryController {
  /**
   * @swagger
   * /api/category/add:
   *   post:
   *     tags:
   *       - Category
   *     summary: Tạo mới danh mục
   *     description: Tạo mới danh mục
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *     responses:
   *       201:
   *         description: Tạo mới danh mục thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async createCategory(req: Request, res: Response) {
    try {
      const category: AddCategoryType = req.body
      const result = await CategoryService.createCategory(category)
      res.json(apiResponse(HttpStatus.CREATED, 'Tạo mới danh mục thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/category:
   *   get:
   *     tags:
   *       - Category
   *     summary: Lấy danh sách danh mục
   *     description: Lấy danh sách danh mục với phân trang, tìm kiếm và sắp xếp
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
   *         description: Danh sách danh mục được lấy thành công
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getAllCategories(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, search = '', sort = 'createdAt', order = 'DESC' } = req.query

      const result = await CategoryService.getAllCategories(
        Number(page),
        Number(limit),
        String(search),
        String(sort),
        String(order)
      )
      res.json(apiResponse(HttpStatus.OK, 'Lấy danh sách danh mục thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/category/{id}:
   *   get:
   *     tags:
   *       - Category
   *     summary: Lấy danh mục cụ thể theo ID
   *     description: Lấy danh mục cụ thể theo ID
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID danh mục
   *     responses:
   *       200:
   *         description: Danh mục được lấy thành công
   *       404:
   *         description: Danh mục không tồn tại
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getCategoryById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const result = await CategoryService.getCategoryById(id)
      res.json(apiResponse(HttpStatus.OK, 'Lấy danh mục thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/category/update/{id}:
   *   put:
   *     tags:
   *       - Category
   *     summary: Cập nhật danh mục
   *     description: Cập nhật danh mục 
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID danh mục
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               description:
   *                 type: string
   *     responses:
   *       200:
   *          description: Danh mục được cập nhật thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async updateCategory(req: Request, res: Response) {
    try {
      const { id } = req.params
      const body: AddCategoryType = req.body
      const result = await CategoryService.updateCategory(id, body)
      res.json(apiResponse(HttpStatus.OK, 'Cập nhật danh mục thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/category/delete/{id}:
   *   delete:
   *     tags:
   *       - Category
   *     summary: Xóa danh mục
   *     description: Xóa danh mục
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID danh mục
   *     responses:
   *       200:
   *         description: Danh mục được xóa thành công
   *       400:
   *         description: Không tìm thấy danh mục
   *       500:
   *         description: Lỗi máy chủ
   */
  static async deleteCategory(req: Request, res: Response) {
    try {
      const { id } = req.params
      await CategoryService.deleteCategory(id)
      res.status(HttpStatus.OK).json(apiResponse(HttpStatus.OK, 'Xóa danh mục thành công', null))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
} 