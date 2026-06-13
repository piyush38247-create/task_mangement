import {
  Entity,
  Column,
  ManyToMany,
  JoinTable,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";
import { Permission } from "./Permission.js";

@Entity({
  name: "roles",
})
export class Role extends BaseEntity {

  @Column({
    type: "varchar",
    length: 100,
    unique: true,
  })
  name!: string;

  @Column({
    type: "text",
    nullable: true,
  })
  description?: string;

  @ManyToMany(
    () => Permission,
    {
      eager: true,
    }
  )
  @JoinTable({
    name: "role_permissions",
  })
  permissions!: Permission[];
}