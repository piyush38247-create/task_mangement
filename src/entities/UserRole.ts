import {
  Entity,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";
import { User } from "./User.js";
import { Role } from "./Role.js";

@Entity({
  name: "user_roles",
})
export class UserRole extends BaseEntity {

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "user_id",
  })
  user!: User;

  @ManyToOne(() => Role, {
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "role_id",
  })
  role!: Role;

}