import { Request, Response } from 'express'
import { UserService } from '../services/user.service'
import { apiResponse } from '~/utils/apiResponse'
import { HttpStatus } from '~/utils/httpStatus'
import { MedicineService } from '~/services/medicine.service'
import { AddMedicineType } from '~/type/medicine.type'
import { body } from 'express-validator'

/**
 * @swagger
 * tags:
 *   name: Medicine
 *   description: API thuốc
 */

export class MedicineController {
  /**
   * @swagger
   * /api/medicine/add:
   *   post:
   *     summary: Thêm mới thuốc 
   *     description: API để thêm thuốc
   *     tags:
   *       - Medicine
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               price: 
   *                 type: number
   *               type:
   *                 type: string
   *               description:
   *                 type: string
   *               stock: 
   *                 type: number
   *               categoryId: 
   *                 type: string
   *               file:
   *                 type: string
   *                 format: binary
   *     responses:
   *       201:
   *         description: Thêm mới thuốc thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async createMedicine(req: Request, res: Response) {
    try {
      if (!req.file) {
        res.status(400).json(apiResponse(HttpStatus.BAD_REQUEST, 'Ảnh bài viết là bắt buộc', null, true))
        return
      }

      const body: AddMedicineType = req.body
      if (!body.name || !body.description || !body.type || !body.price || !body.stock) {
        res.status(400).json(apiResponse(HttpStatus.BAD_REQUEST, 'Các trường đều không được để trống', null, true))
        return
      }

      // Tao moi
      const medicine = await MedicineService.createMedicine(body, req.file)
      res.json(apiResponse(HttpStatus.CREATED, 'Tạo mới thuốc thành công', medicine))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
  /**
     * @swagger
     * /api/medicine:
     *   get:
     *     summary: Lấy danh sách thuốc
     *     description: API để lấy danh sách thuốc với phân trang, tìm kiếm, và sắp xếp
     *     tags:
     *       - Medicine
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
     *         description: Số lượng thuốc trên mỗi trang
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *         description: Từ khóa tìm kiếm
     *       - in: query
     *         name: sort
     *         schema:
     *           type: string
     *         description: Trường để sắp xếp
     *       - in: query
     *         name: order
     *         schema:
     *           type: string
     *           enum: [ASC, DESC]
     *         description: Thứ tự sắp xếp
     *     responses:
     *       200:
     *         description: Danh sách thuốc trả về thành công
     *       500:
     *         description: Lỗi máy chủ
     */
  static async getAllMedicine(req: Request, res: Response) {
    try {
      const { page = 1, limit = 10, search = '', sort = 'createdAt', order = 'DESC' } = req.query
      const result = await MedicineService.getAllMedicines(
        Number(page),
        Number(limit),
        String(search),
        String(sort),
        String(order)
      )
      res.json(apiResponse(HttpStatus.OK, 'Lấy danh sách thuốc thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
  /**
   * @swagger
   * /api/medicine/{id}:
   *   get:
   *     summary: Lấy chi tiết thuốc
   *     description: API để lấy thông tin chi tiết của một thuốc
   *     tags:
   *       - Medicine
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *         description: ID của thuốc cần lấy thông tin
   *     responses:
   *       200:
   *         description: Trả về thông tin thuốc thành công
   *       404:
   *         description: Thuốc không tồn tại
   *       500:
   *         description: Lỗi máy chủ
   */
  static async getMedicineById(req: Request, res: Response) {
    try {
      const { id } = req.params
      const result = await MedicineService.getMedicineById(id)
      if (!result) {
        res
          .status(HttpStatus.BAD_REQUEST)
          .json(apiResponse(HttpStatus.BAD_REQUEST, 'Thuốc không tồn tại', null, true))
      } else {
        res.json(apiResponse(HttpStatus.OK, 'Lấy thông tin thuốc thành công', result))
      }
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/medicine/update/{id}:
   *   put:
   *     summary: Cập nhật thuốc
   *     description: Cập nhật thông tin của một thuốc
   *     tags:
   *       - Medicine
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               price: 
   *                 type: number
   *               type:
   *                 type: string
   *               description:
   *                 type: string
   *               stock: 
   *                 type: number
   *               categoryId: 
   *                 type: string
   *               file:
   *                 type: string
   *                 format: binary
   *     responses:
   *       200:
   *         description: Cập nhật thành công
   *       400:
   *         description: Dữ liệu không hợp lệ
   *       500:
   *         description: Lỗi máy chủ
   */
  static async updateMedicine(req: Request, res: Response) {
    try {
      const { id } = req.params
      const body: AddMedicineType = req.body
      const file = req.file
      if (!body.name || !body.description || !body.type || !body.price || !body.stock ||!body.categoryId) {
        res.status(400).json(apiResponse(HttpStatus.BAD_REQUEST, 'Các trường đều không được để trống', null, true))
        return
      }

      const result = await MedicineService.updateMedice(id, body, file)
      res.json(apiResponse(HttpStatus.OK, 'Cập nhật thuốc thành công', result))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }

  /**
   * @swagger
   * /api/medicine/delete/{id}:
   *   delete:
   *     summary: Xóa thuốc
   *     description: Xóa một thuốc theo ID
   *     tags:
   *       - Medicine
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: string
   *     responses:
   *       200:
   *         description: Xóa thành công
   *       400:
   *         description: Không tìm thấy thuốc
   *       500:
   *         description: Lỗi máy chủ
   */
  static async deleteMedicine(req: Request, res: Response) {
    try {
      const { id } = req.params
      await MedicineService.deleteMedicine(id)
      res.json(apiResponse(HttpStatus.OK, 'Xóa thuốc thành công', null))
    } catch (error: any) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(apiResponse(HttpStatus.INTERNAL_SERVER_ERROR, error.message, null, true))
    }
  }
}

