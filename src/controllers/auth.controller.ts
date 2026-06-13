
import { Request, Response } from "express";

import {
  register,
  login,
  updateProfile,
  changePassword,
} from "../services/auth.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";

export const registerData = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await register(req.body);

    return successResponse(
      res,
      "User registered successfully.",
      result,
      201
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message,
      null,
      400
    );
  }
};
export const loginUser = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await login(req.body);

    return successResponse(
      res,
      "Login successful.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message,
      null,
      400
    );
  }
};
export const updateProfileData = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.id;

    const result = await updateProfile(
      userId,
      req.body
    );

    return successResponse(
      res,
      "Profile updated successfully.",
      result,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message,
      null,
      400
    );
  }
};
export const changePasswordUser = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.user!.id;

    const result = await changePassword(
      userId,
      req.body
    );

    return successResponse(
      res,
      result.message,
      null,
      200
    );
  } catch (error: any) {
    return errorResponse(
      res,
      error.message,
      null,
      400
    );
  }
};

