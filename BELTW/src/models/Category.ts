import { Table, Column, Model, DataType, PrimaryKey, Default, HasMany } from "sequelize-typescript";
import { User } from "./User";
import { Medicine } from "./Medicine";
@Table({
  timestamps: true
})
export class Category extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @Column(DataType.STRING)
  name!: string

  @Column(DataType.TEXT)
  description!: string

  @HasMany(() => Medicine)
  medicine!: Medicine[]
}