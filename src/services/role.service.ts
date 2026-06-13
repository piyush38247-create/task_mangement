import { In } from "typeorm";
 import { AppDataSource } from "../config/database.js"; 
 import { Role } from "../entities/Role.js";
  import { Permission } from "../entities/Permission.js";
import { User } from "../entities/User.js";
  const userRepository = AppDataSource.getRepository(User);
 const roleRepository = AppDataSource.getRepository(Role);
const permissionRepository = AppDataSource.getRepository(Permission);
export const createRole = async (data: {
  name: string;
  description?: string;
}) => {
  try {
    const exists = await roleRepository.findOne({
      where: {
        name: data.name,
      },
    });

    if (exists) {
      throw new Error("Role already exists.");
    }

    const role = new Role();

    role.name = data.name;
    role.description = data.description;

    return await roleRepository.save(role);
  } catch (error) {
    throw error;
  }
};


export const getRoles = async () => {
  try {
    return await roleRepository.find({
      relations: {
        permissions: true,
      },
      order: {
        createdAt: "DESC",
      },
    });
  } catch (error) {
    throw error;
  }
};


export const getRoleById = async (
  id: string
) => {
  try {
    const role = await roleRepository.findOne({
      where: {
        id,
      },
      relations: {
        permissions: true,
      },
    });

    if (!role) {
      throw new Error("Role not found.");
    }

    return role;
  } catch (error) {
    throw error;
  }
};
export const updateRole = async (
  id: string,
  data: {
    name?: string;
    description?: string;
  }
) => {
  try {
    const role = await roleRepository.findOne({
      where: {
        id,
      },
    });

    if (!role) {
      throw new Error("Role not found.");
    }

    if (data.name !== undefined) {
      role.name = data.name;
    }

    if (data.description !== undefined) {
      role.description = data.description;
    }

    return await roleRepository.save(role);
  } catch (error) {
    throw error;
  }
};


export const deleteRole = async (
  id: string
) => {
  try {
    const role = await roleRepository.findOne({
      where: {
        id,
      },
    });

    if (!role) {
      throw new Error("Role not found.");
    }

    await roleRepository.remove(role);

    return {
      success: true,
      message: "Role deleted successfully.",
    };
  } catch (error) {
    throw error;
  }
};


export const assignPermissionsToRole = async (
  roleId: string,
  permissionIds: string[]
) => {
  try {
    const role = await roleRepository.findOne({
      where: {
        id: roleId,
      },
      relations: {
        permissions: true,
      },
    });

    if (!role) {
      throw new Error("Role not found.");
    }

    const permissions =
      await permissionRepository.find({
        where: {
          id: In(permissionIds),
        },
      });

    if (permissions.length === 0) {
      throw new Error(
        "No valid permissions found."
      );
    }

    role.permissions = permissions;

    await roleRepository.save(role);

    return {
      success: true,
      message:
        "Permissions assigned successfully.",
      data: role,
    };
  } catch (error) {
    throw error;
  }
};



export const assignRolesToUser = async (
  userId: string,
  roleIds: string[]
) => {
  const user = await userRepository.findOne({
    where: { id: userId },
    relations: {
      roles: true,
    },
  });

  if (!user) {
    throw new Error("User not found");
  }

  const roles = await roleRepository.find({
    where: {
      id: In(roleIds),
    },
  });

  if (!roles.length) {
    throw new Error("Roles not found");
  }

  user.roles = [...roles];

  await userRepository.save(user);

  return user;
};