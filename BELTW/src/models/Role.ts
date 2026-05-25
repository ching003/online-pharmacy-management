import { Table, Column, Model, DataType, PrimaryKey, Default, HasMany } from "sequelize-typescript";
import { User } from './User'

@Table({
  timestamps: true
})

export class Role extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4) // UUID tự động
  @Column(DataType.UUID)
  id: string = ''

  @Column(DataType.STRING)
  name!: string

  @HasMany(() => User)
  users!: User[]
}
