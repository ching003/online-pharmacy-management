import cloudinary from "~/config/cloudinary";
import uploadToCloudinary from "~/utils/upload";
import { Op } from "sequelize";
import { AddMedicineType } from "~/type/medicine.type";
import { Medicine } from "~/models/Medicine";
import { Category } from "~/models/Category";
import moment from 'moment'

export class MedicineService {
  static async createMedicine(body: AddMedicineType, file: Express.Multer.File) {
    // Upload ảnh lên Cloudinary
    const uploadResult = await uploadToCloudinary(file.buffer)
    const medicine = await Medicine.create({ ...body, img: uploadResult.secure_url })
    const category = await Category.findByPk(body.categoryId)
    return medicine
      ? {
        id: medicine?.dataValues.id,
        name: medicine?.dataValues.id,
        price: medicine?.dataValues.price,
        type: medicine?.dataValues.type,
        description: medicine?.dataValues.description,
        stock: medicine?.dataValues.stock,
        img: medicine?.dataValues.img,
        category: {
          id: category?.dataValues.id,
          name: category?.dataValues.name,
          description: category?.dataValues.description
        },
        createdAt: moment(medicine?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(medicine?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      }
      : null
  }

  static async getAllMedicines(page: number, limit: number, search: string, sort: string, order: string) {
    try {
      const offset = (page - 1) * limit
      const whereCondition = search ? { name: { [Op.like]: `%${search}%` } } : {}

      const { rows, count } = await Medicine.findAndCountAll({
        where: whereCondition,
        order: [[sort, order]],
        limit,
        offset,
        include: [
          {
            model: Category,
            as: 'category',
            required: true
          }
        ]
      })
      return {
        total: count,
        medicines: rows.map((medicine) => {
          return {
            id: medicine?.dataValues.id,
            name: medicine?.dataValues.id,
            price: medicine?.dataValues.price,
            type: medicine?.dataValues.type,
            description: medicine?.dataValues.description,
            stock: medicine?.dataValues.stock,
            img: medicine?.dataValues.img,
            category: {
              id: medicine?.dataValues.category?.dataValues.id,
              name: medicine?.dataValues.category?.dataValues.name,
              description: medicine?.dataValues.category?.dataValues.description
            },
            createdAt: moment(medicine?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
            updatedAt: moment(medicine?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
          }
        })
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async getMedicineById(id: string) {
    try {
      const medicine = await Medicine.findByPk(id, {
        include: [
          {
            model: Category,
            as: 'category',
            required: true
          }
        ]
      })
      if (!medicine) throw new Error('Thuốc không tồn tại')

      return medicine
        ? {
          id: medicine?.dataValues.id,
          name: medicine?.dataValues.id,
          price: medicine?.dataValues.price,
          type: medicine?.dataValues.type,
          description: medicine?.dataValues.description,
          stock: medicine?.dataValues.stock,
          img: medicine?.dataValues.img,
          category: {
            id: medicine?.dataValues.category?.dataValues.id,
            name: medicine?.dataValues.category?.dataValues.name,
            description: medicine?.dataValues.category?.dataValues.description
          },
          createdAt: moment(medicine?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(medicine?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async updateMedice(id: string, body: AddMedicineType, file?: Express.Multer.File) {
    const medicine = await Medicine.findByPk(id, {
      include: [
        {
          model: Category,
          as: 'category',
          required: true
        }
      ]
    })
    if (!medicine) throw new Error('Thuốc không tồn tại')

    let imageUrl = medicine?.dataValues.img

    if (file) {
      // **Lấy public_id từ URL ảnh cũ**
      const oldImagePublicId = imageUrl.split('/').pop()?.split('.')[0]
      // **Xóa ảnh cũ trên Cloudinary**
      if (oldImagePublicId) {
        await cloudinary.uploader.destroy(`LTW/${oldImagePublicId}`)
      }

      // **Tải ảnh mới lên Cloudinary**
      const uploadResult = await uploadToCloudinary(file.buffer)
      imageUrl = uploadResult.secure_url

    }
    await Medicine.update({ ...body, img: imageUrl }, { where: { id } })

    return medicine
      ? {
        id: medicine?.dataValues.id,
        name: medicine?.dataValues.id,
        price: medicine?.dataValues.price,
        type: medicine?.dataValues.type,
        description: medicine?.dataValues.description,
        stock: medicine?.dataValues.stock,
        img: medicine?.dataValues.img,
        category: {
          id: medicine?.dataValues.category?.dataValues.id,
          name: medicine?.dataValues.category?.dataValues.name,
          description: medicine?.dataValues.category?.dataValues.description
        },
        createdAt: moment(medicine?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(medicine?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      }
      : null
  }
  static async deleteMedicine(id: string) {
    const medicine = await Medicine.findByPk(id)
    if (!medicine) throw new Error('Thuốc không tồn tại')

    // **Lấy public_id từ URL ảnh**
    const imagePublicId = medicine?.dataValues.img.split('/').pop()?.split('.')[0]

    // **Xóa ảnh trên Cloudinary**
    if (imagePublicId) {
      await cloudinary.uploader.destroy(`LTW/${imagePublicId}`)
    }
    await medicine.destroy()
    return { message: 'Xóa thuốc thành công' }
  }
}