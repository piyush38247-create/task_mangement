
import { Router } from "express";

import {
  createTaskController,
  getTasksController,
  getTaskByIdController,
  updateTaskController,
  changeStatusController,
  deleteTaskController,
} from "../controllers/task.controller.js";

import {
  createTaskSchema,
  updateTaskSchema,
  changeTaskStatusSchema,
  taskIdSchema,
  taskQuerySchema,
} from "../model/task.model.js";

import {
  validateBody,
  validateParams,
  validateQuery,
} from "../middlewares/validate.middleware.js";

import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = Router();
router.post(
  "/",
  authenticate,
  authorize("task:create"),
  validateBody(createTaskSchema),
  createTaskController
);


router.get(
  "/",
  authenticate,
  authorize("task:read"),
  validateQuery(taskQuerySchema),
  getTasksController
);
router.get(
  "/:id",
  authenticate,
  authorize("task:read"),
  validateParams(taskIdSchema),
  getTaskByIdController
);
router.put(
  "/:id",
  authenticate,
  authorize("task:update"),
  validateParams(taskIdSchema),
  validateBody(updateTaskSchema),
  updateTaskController
);
router.patch(
  "/:id/status",
  authenticate,
  authorize("task:update"),
  validateParams(taskIdSchema),
  validateBody(changeTaskStatusSchema),
  changeStatusController
);
router.delete(
  "/:id",
  authenticate,
  authorize("task:delete"),
  validateParams(taskIdSchema),
  deleteTaskController
);

export default router;
