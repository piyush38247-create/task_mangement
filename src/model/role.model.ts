

export interface CreateRole {
  name: string;
  description?: string;
}

export interface UpdateRole {
  name?: string;
  description?: string;
}

export interface AssignPermissions {
  permissionIds: string[];
}


export const createRoleSchema = {
  type: "object",

  properties: {
    name: {
      type: "string",
      minLength: 2,
      maxLength: 100,
    },

    description: {
      type: "string",
      maxLength: 500,
    },
  },

  required: ["name"],

  additionalProperties: false,

  errorMessage: {
    required: {
      name: "Role name is required.",
    },

    properties: {
      name:
        "Role name must be between 2 and 100 characters.",

      description:
        "Description must not exceed 500 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;


export const updateRoleSchema = {
  type: "object",

  properties: {
    name: {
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
        "Role name must be between 2 and 100 characters.",

      description:
        "Description must not exceed 500 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;


export const roleIdSchema = {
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
      id: "Role id is required.",
    },

    properties: {
      id: "Role id must be a valid UUID.",
    },
  },
} as const;


export const assignPermissionSchema = {
  type: "object",

  properties: {
    permissionIds: {
      type: "array",

      items: {
        type: "string",
        format: "uuid",
      },

      minItems: 1,
    },
  },

  required: ["permissionIds"],

  additionalProperties: false,

  errorMessage: {
    required: {
      permissionIds:
        "permissionIds is required.",
    },

    properties: {
      permissionIds:
        "permissionIds must be an array of UUIDs.",
    },
  },
} as const;



export const assignRoleSchema = {
  type: "object",

  properties: {
    roleIds: {
      type: "array",

      items: {
        type: "string",
        format: "uuid",
      },

      minItems: 1,
    },
  },

  required: [
    "roleIds",
  ],

  additionalProperties: false,
} as const;
