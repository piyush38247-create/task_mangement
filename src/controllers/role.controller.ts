import { Request, Response } from "express";

import {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
  assignPermissionsToRole,
  assignRolesToUser,
  
} from "../services/role.service.js";

import {
  successResponse,
  errorResponse,
} from "../utils/response.js";
export const createRoleController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await createRole(req.body);

    return successResponse(
      res,
      "Role created successfully.",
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
export const getRolesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const result = await getRoles();

    return successResponse(
      res,
      "Roles fetched successfully.",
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
export const getRoleByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await getRoleById(
      String(req.params.id)
    );

    return successResponse(
      res,
      "Role fetched successfully.",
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
export const updateRoleController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await updateRole(
      String(req.params.id),
      req.body
    );

    return successResponse(
      res,
      "Role updated successfully.",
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
export const deleteRoleController = async (
  req: Request,
  res: Response
) => {
  try {
    const result = await deleteRole(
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
export const assignPermissionsController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await assignPermissionsToRole(
          String(req.params.id),
          req.body.permissionIds
        );

      return successResponse(
        res,
        "Permissions assigned successfully.",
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


  export const assignRolesController =
  async (
    req: Request,
    res: Response
  ) => {
    try {
      const result =
        await assignRolesToUser(
          String(req.params.id),
          req.body.roleIds
        );

      return res.status(200).json({
        success: true,
        message:
          "Roles assigned successfully.",
        data: result,
      });
    } catch (error: any) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  };

