import { Table, Column, Model, DataType, PrimaryKey, Default, BelongsTo, ForeignKey, HasMany, AutoIncrement } from "sequelize-typescript";
import { Cart } from "./Cart";
import { OrderDetail } from "./OrderDetail";
import { Category } from "./Category";

@Table({
  timestamps: true
})
export class Medicine extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @Column(DataType.STRING)
  name!: string

  @Column(DataType.INTEGER)
  price!: number

  @Column(DataType.STRING)
  type!: string

  @Column(DataType.STRING)
  description!: String

  @Column(DataType.INTEGER)
  stock!: number

  @Column(DataType.STRING)
  img!: String

  @ForeignKey(() => Category)
  @Column(DataType.UUID)
  categoryId!: string

  @HasMany(() => Cart)
  cart!: Cart[]

  @HasMany(() => OrderDetail)
  orderDetail!: OrderDetail[]

  @BelongsTo(() => Category)
  category!: Category
}