import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from "sequelize-typescript";
import { Medicine } from "./Medicine";
import { Order } from "./Order";

@Table({
  timestamps: true
})
export class OrderDetail extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @ForeignKey(() => Order)
  @Column(DataType.UUID)
  orderId!: number

  @ForeignKey(() => Medicine)
  @Column(DataType.UUID)
  medicineId!: number

  @Column(DataType.INTEGER)
  quantity!: number

  @Column(DataType.BOOLEAN)
  selected !: boolean

  @BelongsTo(() => Order)
  order!: Order

  @BelongsTo(() => Medicine)
  medicine!: Medicine
}