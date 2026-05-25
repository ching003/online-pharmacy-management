import { Op } from "sequelize";
import { Promotion } from "~/models/Promotion";
import { AddPromotionType } from "~/type/promotion.type";
import moment from 'moment';
import cloudinary from "~/config/cloudinary";
import uploadToCloudinary from "~/utils/upload";

export class PromotionService {
  static async createPromotion(body: AddPromotionType, file?: Express.Multer.File) {
    try {
      let imageUrl = '';
      if (file) {
        const uploadResult = await uploadToCloudinary(file.buffer);
        imageUrl = uploadResult.secure_url;
      }

      const promotion = await Promotion.create({ ...body, img: imageUrl });
      return promotion
        ? {
          id: promotion?.dataValues.id,
          title: promotion?.dataValues.title,
          discount: promotion?.dataValues.discount,
          startDate: moment(promotion?.dataValues.startDate).format('DD/MM/YYYY'),
          endDate: moment(promotion?.dataValues.endDate).format('DD/MM/YYYY'),
          content: promotion?.dataValues.content,
          img: promotion?.dataValues.img,
          createdAt: moment(promotion?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(promotion?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async getAllPromotions(page: number, limit: number, search: string, sort: string, order: string) {
    try {
      const offset = (page - 1) * limit;
      const whereCondition = search ? { title: { [Op.like]: `%${search}%` } } : {};

      const { rows, count } = await Promotion.findAndCountAll({
        where: whereCondition,
        order: [[sort, order]],
        limit,
        offset
      });

      return {
        total: count,
        promotions: rows.map((promotion) => ({
          id: promotion?.dataValues.id,
          title: promotion?.dataValues.title,
          discount: promotion?.dataValues.discount,
          startDate: moment(promotion?.dataValues.startDate).format('DD/MM/YYYY'),
          endDate: moment(promotion?.dataValues.endDate).format('DD/MM/YYYY'),
          content: promotion?.dataValues.content,
          img: promotion?.dataValues.img,
          createdAt: moment(promotion?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(promotion?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }))
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async getPromotionById(id: string) {
    try {
      const promotion = await Promotion.findByPk(id);
      if (!promotion) throw new Error('Khuyến mãi không tồn tại');

      return promotion
        ? {
          id: promotion?.dataValues.id,
          title: promotion?.dataValues.title,
          discount: promotion?.dataValues.discount,
          startDate: moment(promotion?.dataValues.startDate).format('DD/MM/YYYY'),
          endDate: moment(promotion?.dataValues.endDate).format('DD/MM/YYYY'),
          content: promotion?.dataValues.content,
          img: promotion?.dataValues.img,
          createdAt: moment(promotion?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
          updatedAt: moment(promotion?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
        }
        : null;
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async updatePromotion(id: string, body: AddPromotionType, file?: Express.Multer.File) {
    try {
      const promotion = await Promotion.findByPk(id);
      if (!promotion) throw new Error('Khuyến mãi không tồn tại');

      let imageUrl = promotion?.dataValues.img;

      if (file) {
        // Delete old image if exists
        if (imageUrl) {
          const oldImagePublicId = imageUrl.split('/').pop()?.split('.')[0];
          if (oldImagePublicId) {
            await cloudinary.uploader.destroy(`LTW/${oldImagePublicId}`);
          }
        }

        // Upload new image
        const uploadResult = await uploadToCloudinary(file.buffer);
        imageUrl = uploadResult.secure_url;
      }

      await promotion.update({ ...body, img: imageUrl });

      return {
        id: promotion?.dataValues.id,
        title: promotion?.dataValues.title,
        discount: promotion?.dataValues.discount,
        startDate: moment(promotion?.dataValues.startDate).format('DD/MM/YYYY'),
        endDate: moment(promotion?.dataValues.endDate).format('DD/MM/YYYY'),
        content: promotion?.dataValues.content,
        img: promotion?.dataValues.img,
        createdAt: moment(promotion?.dataValues.createdAt).format('DD/MM/YYYY HH:mm:ss'),
        updatedAt: moment(promotion?.dataValues.updatedAt).format('DD/MM/YYYY HH:mm:ss')
      };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }

  static async deletePromotion(id: string) {
    try {
      const promotion = await Promotion.findByPk(id);
      if (!promotion) throw new Error('Khuyến mãi không tồn tại');

      // Delete image from Cloudinary if exists
      const imageUrl = promotion?.dataValues.img;
      if (imageUrl) {
        const imagePublicId = imageUrl.split('/').pop()?.split('.')[0];
        if (imagePublicId) {
          await cloudinary.uploader.destroy(`LTW/${imagePublicId}`);
        }
      }

      await promotion.destroy();
      return { message: 'Xóa khuyến mãi thành công' };
    } catch (error: any) {
      throw new Error(error.message);
    }
  }
} 