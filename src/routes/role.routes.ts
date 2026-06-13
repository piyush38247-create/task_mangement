import { Router } from "express";

import {
  createRoleController,
  getRolesController,
  getRoleByIdController,
  updateRoleController,
  deleteRoleController,
  assignPermissionsController,
  assignRolesController,
} from "../controllers/role.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

import {
  validateBody,
  validateParams,
} from "../middlewares/validate.middleware.js";

import {
  createRoleSchema,
  updateRoleSchema,
  roleIdSchema,
  assignPermissionSchema,
  assignRoleSchema,
} from "../model/role.model.js";
import { authorize } from "../middlewares/role.middleware.js";

const router = Router();
router.post(
  "/",
  authenticate,
  validateBody(createRoleSchema),
  createRoleController
);
router.get(
  "/",
  authenticate,
  getRolesController
);
router.get(
  "/:id",
  authenticate,
  validateParams(roleIdSchema),
  getRoleByIdController
);
router.put(
  "/:id",
  authenticate,
  validateParams(roleIdSchema),
  validateBody(updateRoleSchema),
  updateRoleController
);
router.delete(
  "/:id",
  authenticate,
  validateParams(roleIdSchema),
  deleteRoleController
);
router.post(
  "/:id/permissions",
  authenticate,
  validateParams(roleIdSchema),
  validateBody(assignPermissionSchema),
  assignPermissionsController
);


router.post(
  "/:id/roles",
  authenticate,
  // authorize("role:create"),
  validateBody(assignRoleSchema),
  assignRolesController
);

export default router;