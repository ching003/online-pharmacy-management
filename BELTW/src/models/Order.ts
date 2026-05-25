import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo, HasMany } from "sequelize-typescript";
import { User } from "./User";
import { OrderDetail } from "./OrderDetail";

@Table({
  timestamps: true
})
export class Order extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  userId!: number

  @Column(DataType.INTEGER)
  discount!: number

  @Column(DataType.INTEGER)
  totalPrice!: number

  @Column(DataType.INTEGER)
  discountAmount!: number

  @BelongsTo(() => User)
  user!: User

  @HasMany(() => OrderDetail)
  orderDetail!: OrderDetail[]

}