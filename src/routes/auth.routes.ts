
import { Router } from "express";

import {
  registerData,
  loginUser,
  updateProfileData,
  changePasswordUser,
} from "../controllers/auth.controller.js";

import {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  changePasswordSchema,
} from "../model/auth.model.js";

import { validateBody } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = Router();

router.post(
  "/register",
  validateBody(registerSchema),
  registerData
);

router.post(
  "/login",
  validateBody(loginSchema),
  loginUser
);

router.put(
  "/profile",
  authenticate,
  validateBody(updateProfileSchema),
  updateProfileData
);

router.put(
  "/change-password",
  authenticate,
  validateBody(changePasswordSchema),
  changePasswordUser
);

export default router

