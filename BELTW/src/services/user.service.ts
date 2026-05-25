import { updateUserBySelfType } from '~/type/user.type'
import { Op } from 'sequelize'
import { User } from '~/models/User'
import { Role } from '~/models/Role'
import moment from 'moment'

export class UserService {
  static async getUsers(page: number, limit: number, search: string, sort: string, order: string) {
    try {
      const offset = (page - 1) * limit

      // Điều kiện tìm kiếm theo userName, email, phone
      const whereCondition: any = {}

      if (search) {
        whereCondition[Op.or] = [
          { userName: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
          { phone: { [Op.like]: `%${search}%` } }
        ]
      }

      // Tìm và đếm số lượng user
      const { rows, count } = await User.findAndCountAll({
        where: whereCondition,
        include: [
          {
            model: Role,
            as: 'role',
            attributes: ['name', 'id']
          }
        ],
        order: [[sort, order]],
        limit,
        offset
      })

      // Trả về kết quả
      return {
        total: count,
        users: rows.map((user) => ({
          id: user?.dataValues.id,
          userName: user?.dataValues.userName,
          email: user?.dataValues.email,
          phone: user?.dataValues.phone,
          gender: user?.dataValues.gender,
          address: user?.dataValues.address,
          roleName: user?.dataValues.role?.dataValues.name,
          roleId: user?.dataValues.role?.dataValues.id,
          img: user?.dataValues.img,
          status: user?.dataValues.status,
          birthDate: user?.dataValues.birthDate
            ? moment(user?.dataValues.birthDate).format('DD/MM/YYYY') // Hiển thị lại dd-mm-yyyy
            : null,
          createdAt: moment(user?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(user?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }))
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }
  static async getUserById(id: string) {
    try {
      // Lấy người dùng theo ID
      const user = await User.findByPk(id)
      const role = await Role.findByPk(user?.dataValues.roleId)
      if (!user) return null
      return {
        id: user?.dataValues.id,
        userName: user?.dataValues.userName,
        email: user?.dataValues.email,
        birthDate: moment(user?.dataValues.birthDate).format('DD/MM/YYYY'), // Hiển thị lại dd-mm-yyyy
        gender: user?.dataValues.gender,
        address: user?.dataValues.address,
        roleName: role?.dataValues.name,
        roleId: user?.dataValues.roleId,
        phone: user?.dataValues.phone,
        img: user?.dataValues.img,
        status: user?.dataValues.status,
        createdAt: moment(user?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(user?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  // Cập nhật thông tin người dùng

  static async updateUserBySelf(userId: string, body: updateUserBySelfType) {
    try {
      const formattedBirthDate = body.birthDate ? moment(body.birthDate, 'DD/MM/YYYY').format('YYYY-MM-DD') : null
      // Kiểm tra email hoặc số điện thoại đã tồn tại
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [{ email: body.email }, { phone: body.phone }],
          id: { [Op.ne]: userId } // Loại trừ chính người dùng đang cập nhật
        }
      })
      if (existingUser) {
        throw new Error('Email hoặc số điện thoại đã tồn tại')
      }
      const user = await User.findByPk(userId)
      if (user) {
        await user.update({
          userName: body.userName,
          birthDate: formattedBirthDate,
          gender: body.gender,
          address: body.address,
          phone: body.phone,
          email: body.email,
          img: body.img
        })
      }
      return {
        message: 'Cập nhật người dùng thành công',
        user: {
          userName: user?.dataValues.userName,
          birthDate: user?.dataValues.birthDate
            ? moment(user?.dataValues.birthDate).format('DD/MM/YYYY') // Hiển thị lại dd-mm-yyyy
            : null,
          gender: user?.dataValues.gender,
          address: user?.dataValues.address,
          phone: user?.dataValues.phone,
          email: user?.dataValues.email,
          img: user?.dataValues.img,
          status: user?.dataValues.status,
          id: user?.dataValues.id,
          createdAt: moment(user?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(user?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  // Xóa người dùng
  static async deleteUser(id: string) {
    try {
      const user = await User.findByPk(id)
      if (!user) {
        throw new Error('Người dùng không tồn tại')
      }
      // Xóa người dùng
      await user.destroy()
    } catch (error: any) {
      throw new Error(error.message)
    }
  }
}
