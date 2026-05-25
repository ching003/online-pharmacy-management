import { Table, Column, Model, DataType, PrimaryKey, Default, ForeignKey, BelongsTo } from "sequelize-typescript";
import { User } from "./User";
import { Medicine } from "./Medicine";
@Table({
  timestamps: true
})
export class Cart extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  userId!: number

  @ForeignKey(() => Medicine)
  @Column(DataType.UUID)
  medicineId!: number

  @Column(DataType.INTEGER)
  quantity!: number

  @Column(DataType.BOOLEAN)
  selected !: boolean

  @BelongsTo(() => User)
  user!: User

  @BelongsTo(() => Medicine)
  medicine!: Medicine
}