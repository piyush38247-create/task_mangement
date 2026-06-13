
import bcrypt from "bcrypt";

import { AppDataSource } from "../config/database.js";
import { User } from "../entities/User.js";
import { generateToken } from "../utils/jwt.js";

import {
  Register,
  Login,
  UpdateProfile,
  ChangePassword,
} from "../model/auth.model.js";

const userRepository =
  AppDataSource.getRepository(User);
export const register = async (
  data: Register
) => {
  try {
    const existingUser =
      await userRepository.findOne({
        where: {
          email: data.email,
        },
      });

    if (existingUser) {
      throw new Error(
        "Email already exists."
      );
    }

    const hashedPassword =
      await bcrypt.hash(
        data.password,
        10
      );

    const user = new User();

    user.name = data.name;
    user.email = data.email;
    user.password = hashedPassword;

    await userRepository.save(user);

    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      user,
      token,
    };
  } catch (error) {
    throw error;
  }
};
export const login = async (
  data: Login
) => {
  try {
    const user =
      await userRepository.findOne({
        where: {
          email: data.email,
        },
        relations: {
          roles: true,
        },
      });

    if (!user) {
      throw new Error(
        "Invalid credentials."
      );
    }

    const isMatch =
      await bcrypt.compare(
        data.password,
        user.password
      );

    if (!isMatch) {
      throw new Error(
        "Invalid credentials."
      );
    }

    const token = generateToken({
      id: user.id,
      email: user.email,
    });

    return {
      user,
      token,
    };
  } catch (error) {
    throw error;
  }
};
export const updateProfile =
  async (
    userId: string,
    data: UpdateProfile
  ) => {
    try {
      const user =
        await userRepository.findOne({
          where: {
            id: userId,
          },
        });

      if (!user) {
        throw new Error(
          "User not found."
        );
      }

      if (
        data.name !== undefined
      ) {
        user.name = data.name;
      }

      if (
        data.email !== undefined
      ) {
        user.email = data.email;
      }

      await userRepository.save(user);

      return user;
    } catch (error) {
      throw error;
    }
  };
export const changePassword =
  async (
    userId: string,
    data: ChangePassword
  ) => {
    try {
      const user =
        await userRepository.findOne({
          where: {
            id: userId,
          },
        });

      if (!user) {
        throw new Error(
          "User not found."
        );
      }

      const isMatch =
        await bcrypt.compare(
          data.oldPassword,
          user.password
        );

      if (!isMatch) {
        throw new Error(
          "Old password is incorrect."
        );
      }

      if (
        data.newPassword !==
        data.confirmPassword
      ) {
        throw new Error(
          "Passwords do not match."
        );
      }

      user.password =
        await bcrypt.hash(
          data.newPassword,
          10
        );

      await userRepository.save(user);

      return {
        success: true,
        message:
          "Password changed successfully.",
      };
    } catch (error) {
      throw error;
    }
  };
