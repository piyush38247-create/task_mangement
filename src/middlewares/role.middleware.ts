
import {
  Request,
  Response,
  NextFunction,
} from "express";

import { AppDataSource } from "../config/database.js";
import { User } from "../entities/User.js";

const userRepository =
  AppDataSource.getRepository(User);

export const authorize =
  (permission: string) =>
  async (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    try {
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized",
        });
      }

      const user =
        await userRepository.findOne({
          where: {
            id: req.user.id,
          },
          relations: {
            roles: {
              permissions: true,
            },
          },
        });

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "User not found",
        });
      }

      const permissions =
        user.roles.flatMap((role) =>
          role.permissions.map(
            (permission) => permission.name
          )
        );

      if (
        !permissions.includes(permission)
      ) {
        return res.status(403).json({
          success: false,
          message: "Permission denied",
        });
      }

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal Server Error",
      });
    }
  };

