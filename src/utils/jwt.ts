import jwt, {
  Secret,
  SignOptions,
} from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET: Secret =
  process.env.JWT_SECRET as Secret;

const JWT_EXPIRES_IN =
  process.env.JWT_EXPIRES_IN || "1d";

export interface JwtPayload {
  id: string;
  email: string;
}

export const generateToken = (
  payload: JwtPayload
): string => {
  return jwt.sign(
    payload,
    JWT_SECRET,
    {
      expiresIn: JWT_EXPIRES_IN,
    } as SignOptions
  );
};

export const verifyToken = (
  token: string
): JwtPayload => {
  return jwt.verify(
    token,
    JWT_SECRET
  ) as JwtPayload;
};