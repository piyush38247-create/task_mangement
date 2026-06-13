import { Request, Response, NextFunction } from "express";

import { verifyToken } from "../utils/jwt.js";
import { AppDataSource } from "../config/database.js";
import { User } from "../entities/User.js";

const userRepository =
  AppDataSource.getRepository(User);

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        roles: string[];
      };
    }
  }
}

export const authenticate = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader =
      req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message:
          "Authorization token is required.",
      });
    }

    if (!authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message:
          "Invalid Authorization format.",
      });
    }

    const token =
      authHeader.split(" ")[1];

    const payload =
      verifyToken(token);

    const user =
      await userRepository.findOne({
        where: {
          id: payload.id,
        },
        relations: {
          roles: true,
        },
      });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found.",
      });
    }

    req.user = {
      id: user.id,
      email: user.email,
      roles: user.roles.map(
        (role) => role.name
      ),
    };

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message:
        "Invalid or Expired Token.",
    });
  }
};

