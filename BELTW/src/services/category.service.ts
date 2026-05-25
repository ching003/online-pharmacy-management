import { Op } from "sequelize";
import { Category } from "~/models/Category";
import moment from 'moment'
import { AddCategoryType } from "~/type/category.type";
import { body } from "express-validator";

export class CategoryService {
  static async createCategory(body: AddCategoryType) {
    try {
      const category = await Category.create({
        name: body.name,
        description: body.description
      })
      return category
        ? {
          id: category?.dataValues.id,
          name: category?.dataValues.name,
          description: category?.dataValues.description,
          createdAt: moment(category?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(category?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async getAllCategories(page: number, limit: number, search: string, sort: string, order: string) {
    try {
      const offset = (page - 1) * limit
      const whereCondition = search ? { name: { [Op.like]: `%${search}%` } } : {}

      const { rows, count } = await Category.findAndCountAll({
        where: whereCondition,
        order: [[sort, order]],
        limit,
        offset
      })

      return {
        total: count,
        categories: rows.map((category) => ({
          id: category?.dataValues.id,
          name: category?.dataValues.name,
          description: category?.dataValues.description,
          createdAt: moment(category?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(category?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }))
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async getCategoryById(id: string) {
    try {
      const category = await Category.findByPk(id)
      if (!category) throw new Error('Danh mục không tồn tại')

      return category
        ? {
          id: category?.dataValues.id,
          name: category?.dataValues.name,
          description: category?.dataValues.description,
          createdAt: moment(category?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(category?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async updateCategory(id: string, body: AddCategoryType) {
    try {
      const category = await Category.findByPk(id)
      if (!category) throw new Error('Danh mục không tồn tại')

      await category.update({
        name: body.name,
        description: body.description
      })
      return {
        id: category?.dataValues.id,
        name: category?.dataValues.name,
        description: category?.dataValues.description,
        createdAt: moment(category?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(category?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async deleteCategory(id: string) {
    try {
      const category = await Category.findByPk(id)
      if (!category) throw new Error('Danh mục không tồn tại')

      await category.destroy()
      return { message: 'Xóa danh mục thành công' }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }
}
