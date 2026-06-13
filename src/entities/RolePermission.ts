import {
  Entity,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";
import { Role } from "./Role.js";
import { Permission } from "./Permission.js";

@Entity({
  name: "role_permissions",
})
export class RolePermission extends BaseEntity {

  @ManyToOne(() => Role, {
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "role_id",
  })
  role!: Role;

  @ManyToOne(() => Permission, {
    onDelete: "CASCADE",
  })
  @JoinColumn({
    name: "permission_id",
  })
  permission!: Permission;

}