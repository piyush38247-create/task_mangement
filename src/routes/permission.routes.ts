import { Router } from "express";

import {
  createPermissionController,
  getPermissionsController,
  getPermissionByIdController,
  updatePermissionController,
  deletePermissionController,
} from "../controllers/permission.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

import {
  validateBody,
  validateParams,
} from "../middlewares/validate.middleware.js";

import {
  createPermissionSchema,
  updatePermissionSchema,
  permissionIdSchema,
} from "../model/permission.model.js";

const router = Router();
router.post(
  "/",
  authenticate,
  validateBody(createPermissionSchema),
  createPermissionController
);
router.get(
  "/",
  authenticate,
  getPermissionsController
);
router.get(
  "/:id",
  authenticate,
  validateParams(permissionIdSchema),
  getPermissionByIdController
);
router.put(
  "/:id",
  authenticate,
  validateParams(permissionIdSchema),
  validateBody(updatePermissionSchema),
  updatePermissionController
);
router.delete(
  "/:id",
  authenticate,
  validateParams(permissionIdSchema),
  deletePermissionController
);

export default router;