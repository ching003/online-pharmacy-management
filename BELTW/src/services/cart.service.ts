import { Cart } from '~/models/Cart'
import { Medicine } from '~/models/Medicine'
import { User } from '~/models/User'
import { CreateCart, UpdateCart } from '~/type/cart.type'
import moment from 'moment'

export class CartService {
  static async createCart(body: CreateCart, userId: string) {
    try {
      // Kiểm tra thuốc có tồn tại không
      const medicine = await Medicine.findByPk(body.medicineId)
      if (!medicine) throw new Error('Thuốc không tồn tại')

      // Kiểm tra xem người dùng có tồn tại không
      const user = await User.findByPk(userId)
      if (!user) throw new Error('Người dùng không tồn tại')

      // Kiểm tra xem thuốc đã tồn tại trong giỏ hàng chưa
      const existingCart = await Cart.findOne({
        where: {
          userId,
          medicineId: body.medicineId
        }
      })

      if (existingCart) {
        // Cập nhật số lượng nếu thuốc đã tồn tại trong giỏ hàng
        const updatedCart = await existingCart.update({
          quantity: existingCart.dataValues.quantity + body.quantity
        })
        return {
          id: updatedCart.dataValues.id,
          userId: updatedCart.dataValues.userId,
          medicineId: updatedCart.dataValues.medicineId,
          quantity: updatedCart.dataValues.quantity,
          selected: updatedCart.dataValues.selected,
          createdAt: moment(updatedCart.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(updatedCart.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
      }
      // Thêm mới thuốc vào giỏ hàng
      const cart = await Cart.create({
        userId,
        medicineId: body.medicineId,
        quantity: body.quantity,
        selected: body.selected ?? false
      })

      return cart
        ? {
          id: cart?.dataValues.id,
          userId: cart?.dataValues.userId,
          medicineId: cart?.dataValues.medicineId,
          quantity: cart?.dataValues.quantity,
          selected: cart?.dataValues.selected,
          createdAt: moment(cart?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(cart?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async getAllCartByUserId(page: number, limit: number, sort: string, order: string, user: any) {
    try {
      const findUser = await User.findOne({ where: { id: user.id } })
      if (!findUser) throw new Error('Người dùng không tồn tại')

      const whereCondition = findUser ? { userId: findUser?.dataValues.id } : {}

      const offset = (page - 1) * limit

      const { rows, count } = await Cart.findAndCountAll({
        where: whereCondition,
        order: [[sort, order]],
        limit,
        offset,
        include: [
          {
            model: Medicine,
            attributes: ['id', 'name', 'price', 'image', 'description']
          }
        ]
      })


      return {
        total: count,
        carts: rows.map((cart) => ({
          id: cart?.dataValues.id,
          userId: cart?.dataValues.userId,
          medicineId: cart?.dataValues.medicineId,
          name: cart?.dataValues.medicine?.dataValues.name,
          price: cart?.dataValues.medicine?.dataValues.price,
          image: cart?.dataValues.medicine?.dataValues.image,
          description: cart?.dataValues.medicine?.dataValues.description,
          quantity: cart?.dataValues.quantity,
          selected: cart?.dataValues.selected,
          createdAt: moment(cart?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(cart?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }))
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async updateCart(id: string, body: UpdateCart) {
    try {
      const cart = await Cart.findByPk(id, {
        include: [
          {
            model: Medicine,
            attributes: ['id', 'name', 'price', 'image', 'description']
          }
        ]
      })
      if (!cart) throw new Error('Không tìm thấy giỏ hàng')

      const updatedCart = await cart.update({
        quantity: body.quantity,
        selected: body.selected
      })
      if (body.quantity == 0) {
        await cart.destroy()
        return { message: 'Xóa thuốc khỏi giỏ hàng thành công' }
      }

      return {
        id: updatedCart?.dataValues.id,
        userId: updatedCart?.dataValues.userId,
        medicineId: updatedCart?.dataValues.medicineId,
        name: updatedCart?.dataValues.medicine?.dataValues.name,
        price: updatedCart?.dataValues.medicine?.dataValues.price,
        image: updatedCart?.dataValues.medicine?.dataValues.image,
        description: updatedCart?.dataValues.medicine?.dataValues.description,
        quantity: updatedCart?.dataValues.quantity,
        selected: updatedCart?.dataValues.selected,
        createdAt: moment(updatedCart?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(updatedCart?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

  static async deleteCart(id: string) {
    try {
      const cart = await Cart.findByPk(id)
      if (!cart) throw new Error('Không tìm thấy giỏ hàng')

      await cart.destroy()
      return { message: 'Xóa giỏ hàng thành công' }
    } catch (error: any) {
      throw new Error(error.message)
    }
  }

} 