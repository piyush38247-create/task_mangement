import {
  Entity,
  Column,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";

@Entity({
  name: "permissions",
})
export class Permission extends BaseEntity {

  @Column({
    type: "varchar",
    length: 150,
    unique: true,
  })
  name!: string;

  @Column({
    type: "varchar",
    length: 100,
  })
  resource!: string;

  @Column({
    type: "varchar",
    length: 100,
  })
  action!: string;

  @Column({
    type: "text",
    nullable: true,
  })
  description?: string;
}