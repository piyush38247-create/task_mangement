import { AppDataSource } from "../config/database.js";
import { Permission } from "../entities/Permission.js";

const permissionRepository = AppDataSource.getRepository(Permission);
export const createPermission = async (
  data: {
    name: string;
    resource: string;
    action: string;
    description?: string;
  }
) => {
  try {
    const existingPermission =
      await permissionRepository.findOne({
        where: {
          name: data.name,
        },
      });

    if (existingPermission) {
      throw new Error(
        "Permission already exists."
      );
    }

    const permission = new Permission();

    permission.name = data.name;
    permission.resource = data.resource;
    permission.action = data.action;
    permission.description =
      data.description;

    return await permissionRepository.save(
      permission
    );
  } catch (error) {
    throw error;
  }
};
export const getPermissions = async () => {
  try {
    return await permissionRepository.find({
      order: {
        createdAt: "DESC",
      },
    });
  } catch (error) {
    throw error;
  }
};
export const getPermissionById = async (
  id: string
) => {
  try {
    const permission =
      await permissionRepository.findOne({
        where: {
          id,
        },
      });

    if (!permission) {
      throw new Error(
        "Permission not found."
      );
    }

    return permission;
  } catch (error) {
    throw error;
  }
};
export const updatePermission = async (
  id: string,
  data: {
    name?: string;
    resource?: string;
    action?: string;
    description?: string;
  }
) => {
  try {
    const permission =
      await permissionRepository.findOne({
        where: {
          id,
        },
      });

    if (!permission) {
      throw new Error(
        "Permission not found."
      );
    }

    if (data.name !== undefined) {
      permission.name = data.name;
    }

    if (data.resource !== undefined) {
      permission.resource =
        data.resource;
    }

    if (data.action !== undefined) {
      permission.action =
        data.action;
    }

    if (data.description !== undefined) {
      permission.description =
        data.description;
    }

    return await permissionRepository.save(
      permission
    );
  } catch (error) {
    throw error;
  }
};
export const deletePermission = async (
  id: string
) => {
  try {
    const permission =
      await permissionRepository.findOne({
        where: {
          id,
        },
      });

    if (!permission) {
      throw new Error(
        "Permission not found."
      );
    }

    await permissionRepository.remove(
      permission
    );

    return {
      success: true,
      message:
        "Permission deleted successfully.",
    };
  } catch (error) {
    throw error;
  }
};