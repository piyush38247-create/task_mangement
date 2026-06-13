import { Request, Response } from "express";

import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  changeStatus,
  deleteTask,
} from "../services/task.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

import { TaskStatus } from "../entities/Task.js";
export const createTaskController = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = String(req.user?.id);

    const result = await createTask(
      userId,
      req.body
    );

    return successResponse(
      res,
      "Task created successfully.",
      result,
      201
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      400
    );
  }
};
export const getTasksController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await getTasks({
      page:
        typeof req.query.page === "string"
          ? Number(req.query.page)
          : undefined,

      limit:
        typeof req.query.limit === "string"
          ? Number(req.query.limit)
          : undefined,

      search:
        typeof req.query.search === "string"
          ? req.query.search
          : undefined,

      status:
        typeof req.query.status === "string"
          ? (req.query.status as TaskStatus)
          : undefined,
    });

    return successResponse(
      res,
      "Tasks fetched successfully.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      400
    );
  }
};
export const getTaskByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = String(req.params.id);

    const result = await getTaskById(id);

    return successResponse(
      res,
      "Task fetched successfully.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      404
    );
  }
};
export const updateTaskController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = String(req.params.id);

    const result = await updateTask(
      id,
      req.body
    );

    return successResponse(
      res,
      "Task updated successfully.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      400
    );
  }
};
export const changeStatusController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = String(req.params.id);

    const status = req.body.status as TaskStatus;

    const result = await changeStatus(
      id,
      status
    );

    return successResponse(
      res,
      "Task status updated successfully.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      400
    );
  }
};
export const deleteTaskController = async (
  req: Request,
  res: Response
) => {
  try {
    const id = String(req.params.id);

    const result = await deleteTask(id);

    return successResponse(
      res,
      result.message,
      null,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message || "Something went wrong.",
      null,
      404
    );
  }
};

