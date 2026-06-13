

export interface CreatePermission {
  name: string;
  resource: string;
  action: string;
  description?: string;
}

export interface UpdatePermission {
  name?: string;
  resource?: string;
  action?: string;
  description?: string;
}
export const createPermissionSchema = {
  type: "object",

  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 100,
    },

    resource: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },

    action: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },

    description: {
      type: "string",
      maxLength: 500,
    },
  },

  required: [
    "name",
    "resource",
    "action",
  ],

  additionalProperties: false,

  errorMessage: {
    required: {
      name: "Permission name is required.",
      resource: "Resource is required.",
      action: "Action is required.",
    },

    properties: {
      name:
        "Permission name is invalid.",

      resource:
        "Resource is invalid.",

      action:
        "Action is invalid.",

      description:
        "Description must not exceed 500 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;
export const updatePermissionSchema = {
  type: "object",

  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 100,
    },

    resource: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },

    action: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },

    description: {
      type: "string",
      maxLength: 500,
    },
  },

  additionalProperties: false,

  errorMessage: {
    properties: {
      name:
        "Permission name is invalid.",

      resource:
        "Resource is invalid.",

      action:
        "Action is invalid.",

      description:
        "Description must not exceed 500 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;
export const permissionIdSchema = {
  type: "object",

  properties: {
    id: {
      type: "string",
      format: "uuid",
    },
  },

  required: ["id"],

  additionalProperties: false,

  errorMessage: {
    required: {
      id: "Permission id is required.",
    },

    properties: {
      id:
        "Permission id must be a valid UUID.",
    },
  },
} as const;
