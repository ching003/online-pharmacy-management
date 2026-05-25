import { Table, Column, Model, DataType, PrimaryKey, Default } from "sequelize-typescript";

@Table({
  timestamps: true
})
export class Promotion extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @Column(DataType.STRING)
  title!: string

  @Column(DataType.INTEGER)
  discount!: number

  @Column(DataType.DATE)
  startDate!: Date

  @Column(DataType.DATE)
  endDate !: Date

  @Column(DataType.TEXT)
  content !: string

  @Column(DataType.STRING)
  img!: String
}