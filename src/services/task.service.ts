
import { ILike } from "typeorm";
import { AppDataSource } from "../config/database.js";
import { Task, TaskStatus } from "../entities/Task.js";
import { User } from "../entities/User.js";
import {
  CreateTask,
  UpdateTask,
  TaskQuery,
} from "../model/task.model.js";

const taskRepository = AppDataSource.getRepository(Task);
const userRepository = AppDataSource.getRepository(User);

export const createTask = async (
  userId: string,
  data: CreateTask
) => {
  try {
    const user = await userRepository.findOne({
      where: { id: userId },
    });

    if (!user) {
      throw new Error("User not found.");
    }

    const task = new Task();

    task.title = data.title;
    task.description = data.description;
    task.status =
      data.status ?? TaskStatus.PENDING;
    task.user = user;

    return await taskRepository.save(task);
  } catch (error) {
    throw error;
  }
};

export const getTasks = async (
  query: TaskQuery
) => {
  try {
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 10);
    const skip = (page - 1) * limit;

    const where: any = {};

    if (query.search) {
      where.title = ILike(`%${query.search}%`);
    }

    if (query.status) {
      where.status = query.status;
    }

    const [tasks, total] =
      await taskRepository.findAndCount({
        where,
        skip,
        take: limit,
        order: {
          createdAt: "DESC",
        },
        relations: {
          user: true,
        },
      });

    return {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
      data: tasks,
    };
  } catch (error) {
    throw error;
  }
};

export const getTaskById = async (
  id: string
) => {
  try {
    const task = await taskRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!task) {
      throw new Error("Task not found.");
    }

    return task;
  } catch (error) {
    throw error;
  }
};

export const updateTask = async (
  id: string,
  data: UpdateTask
) => {
  try {
    const task = await taskRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new Error("Task not found.");
    }

    if (data.title !== undefined) {
      task.title = data.title;
    }

    if (data.description !== undefined) {
      task.description = data.description;
    }

    if (data.status !== undefined) {
      task.status = data.status;
    }

    return await taskRepository.save(task);
  } catch (error) {
    throw error;
  }
};

export const changeStatus = async (
  id: string,
  status: TaskStatus
) => {
  try {
    const task = await taskRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new Error("Task not found.");
    }

    task.status = status;

    return await taskRepository.save(task);
  } catch (error) {
    throw error;
  }
};

export const deleteTask = async (
  id: string
) => {
  try {
    const task = await taskRepository.findOne({
      where: { id },
    });

    if (!task) {
      throw new Error("Task not found.");
    }

    await taskRepository.remove(task);

    return {
      success: true,
      message: "Task deleted successfully.",
    };
  } catch (error) {
    throw error;
  }
};

