import { TaskStatus } from "../entities/Task.js";

export interface CreateTask {
  title: string;
  description: string;
  status?: TaskStatus;
}

export interface UpdateTask {
  title?: string;
  description?: string;
  status?: TaskStatus;
}

export interface TaskQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: TaskStatus;
}



export const createTaskSchema = {
  type: "object",

  properties: {
    title: {
      type: "string",
      minLength: 3,
      maxLength: 200,
    },

    description: {
      type: "string",
      minLength: 5,
      maxLength: 1000,
    },

    status: {
      type: "string",
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
      ],
    },
  },

  required: [
    "title",
    "description",
  ],

  additionalProperties: false,

  errorMessage: {
    required: {
      title: "Title is required.",
      description: "Description is required.",
    },

    properties: {
      title:
        "Title must be between 3 and 200 characters.",

      description:
        "Description must be between 5 and 1000 characters.",

      status:
        "Status must be PENDING, IN_PROGRESS or COMPLETED.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const updateTaskSchema = {
  type: "object",

  properties: {
    title: {
      type: "string",
      minLength: 3,
      maxLength: 200,
    },

    description: {
      type: "string",
      minLength: 5,
      maxLength: 1000,
    },

    status: {
      type: "string",
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
      ],
    },
  },

  required: [],

  additionalProperties: false,

  errorMessage: {
    properties: {
      title:
        "Title must be between 3 and 200 characters.",

      description:
        "Description must be between 5 and 1000 characters.",

      status:
        "Status must be PENDING, IN_PROGRESS or COMPLETED.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const taskIdSchema = {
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
      id: "Task id is required.",
    },

    properties: {
      id: "Task id must be a valid UUID.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const taskQuerySchema = {
  type: "object",

  properties: {
    page: {
      type: "integer",
      minimum: 1,
    },

    limit: {
      type: "integer",
      minimum: 1,
      maximum: 100,
    },

    search: {
      type: "string",
      minLength: 1,
    },

    status: {
      type: "string",
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
      ],
    },

    sortBy: {
      type: "string",
      enum: [
        "createdAt",
        "updatedAt",
        "title",
      ],
    },

    sortOrder: {
      type: "string",
      enum: [
        "ASC",
        "DESC",
      ],
    },
  },

  required: [],

  additionalProperties: false,

  errorMessage: {
    properties: {
      page:
        "Page must be greater than or equal to 1.",

      limit:
        "Limit must be between 1 and 100.",

      search:
        "Search value is invalid.",

      status:
        "Status must be PENDING, IN_PROGRESS or COMPLETED.",

      sortBy:
        "sortBy must be createdAt, updatedAt or title.",

      sortOrder:
        "sortOrder must be ASC or DESC.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const changeTaskStatusSchema = {
  type: "object",

  properties: {
    status: {
      type: "string",
      enum: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
      ],
    },
  },

  required: ["status"],

  additionalProperties: false,

  errorMessage: {
    required: {
      status: "Status is required.",
    },

    properties: {
      status:
        "Status must be PENDING, IN_PROGRESS or COMPLETED.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;




