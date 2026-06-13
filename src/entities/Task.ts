import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { BaseEntity } from "./BaseEntity.js";
import { User } from "./User.js";

export enum TaskStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
}

@Entity({
  name: "tasks",
})
export class Task extends BaseEntity {
  @Column({
    type: "varchar",
    length: 200,
  })
  title!: string;

  @Column({
    type: "text",
  })
  description!: string;

  @Column({
    type: "enum",
    enum: TaskStatus,
    default: TaskStatus.PENDING,
  })
  status!: TaskStatus;

  @ManyToOne(
    () => User,
    (user) => user.tasks,
    {
      nullable: false,
      onDelete: "CASCADE",
    }
  )
  @JoinColumn({
    name: "user_id",
  })
  user!: User;
}