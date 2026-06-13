import { Request, Response } from "express";

import {
  createPermission,
  getPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
} from "../services/permission.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";
export const createPermissionController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await createPermission(req.body);

      return successResponse(
        res,
        "Permission created successfully.",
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
export const getPermissionsController =
  async (
    _req: Request,
    res: Response
  ) => {
    try {
      const result =
        await getPermissions();

      return successResponse(
        res,
        "Permissions fetched successfully.",
        result,
        200
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        null,
        500
      );
    }
  };
export const getPermissionByIdController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await getPermissionById(
          String(req.params.id)
        );

      return successResponse(
        res,
        "Permission fetched successfully.",
        result,
        200
      );
    } catch (error: any) {
      return errorResponse(
        res,
        error.message,
        null,
        404
      );
    }
  };
export const updatePermissionController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await updatePermission(
          String(req.params.id),
          req.body
        );

      return successResponse(
        res,
        "Permission updated successfully.",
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
export const deletePermissionController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await deletePermission(
          String(req.params.id)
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

