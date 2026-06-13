

import { Request, Response, NextFunction } from "express";
import { AnySchema, ErrorObject, ValidateFunction } from "ajv";

import ajv from "../utils/ajv.js";

const cache = new WeakMap<object, ValidateFunction>();

const getValidator = (
  schema: AnySchema
): ValidateFunction => {
  if (typeof schema === "object") {
    const cached = cache.get(schema);

    if (cached) {
      return cached;
    }

    const validator = ajv.compile(schema);

    cache.set(schema, validator);

    return validator;
  }

  return ajv.compile(schema);
};

const validate =
  (
    schema: AnySchema,
    source: "body" | "params" | "query"
  ) =>
  (
    req: Request,
    res: Response,
    next: NextFunction
  ) => {
    const validator = getValidator(schema);

    const valid = validator(req[source]);

    if (valid) {
      return next();
    }

    const errors =
      validator.errors?.map(
        (err: ErrorObject) => ({
          field:
            err.instancePath.replace("/", "") ||
            (err.params as any).missingProperty ||
            "",

          message:
            err.message || "Validation error",

          keyword: err.keyword,
        })
      ) ?? [];

    return res.status(400).json({
      success: false,
      status: 400,
      code: "VALIDATION_ERROR",
      message: "Validation Failed",
      errors,
      timestamp: new Date().toISOString(),
    });
  };

export const validateBody = (
  schema: AnySchema
) => validate(schema, "body");

export const validateParams = (
  schema: AnySchema
) => validate(schema, "params");

export const validateQuery = (
  schema: AnySchema
) => validate(schema, "query");

