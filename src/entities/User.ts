import {
  Entity,
  Column,
  ManyToMany,
  JoinTable,
  OneToMany,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";
import { Role } from "./Role.js";
import { Task } from "./Task.js";

@Entity({
  name: "users",
})
export class User extends BaseEntity {

  @Column({
    type: "varchar",
    length: 100,
  })
  name!: string;

  @Column({
    type: "varchar",
    length: 255,
    unique: true,
  })
  email!: string;

  @Column({
    type: "text",
  })
  password!: string;

  @ManyToMany(
    () => Role,
    {
      eager: true,
    }
  )
  @JoinTable({
    name: "user_roles",
  })
  roles!: Role[];

  @OneToMany(
    () => Task,
    (task) => task.user
  )
  tasks!: Task[];
}