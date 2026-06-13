export interface Register {
  name: string;
  email: string;
  password: string;
}

export interface Login{
  email: string;
  password: string;
}

export interface ChangePassword {
  oldPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export interface UpdateProfile {
  name?: string;
  email?: string;
}





export const registerSchema = {
  type: "object",

  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 100,
    },

    email: {
      type: "string",
      format: "email",
    },

    password: {
      type: "string",
      minLength: 6,
      maxLength: 20,
    },
  },

  required: ["name", "email", "password"],

  additionalProperties: false,

  errorMessage: {
    required: {
      name: "Name is required.",
      email: "Email is required.",
      password: "Password is required.",
    },

    properties: {
      name: "Name must be between 3 and 100 characters.",
      email: "Please enter a valid email address.",
      password:
        "Password must be between 6 and 20 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const loginSchema = {
  type: "object",

  properties: {
    email: {
      type: "string",
      format: "email",
    },

    password: {
      type: "string",
      minLength: 6,
    },
  },

  required: ["email", "password"],

  additionalProperties: false,

  errorMessage: {
    required: {
      email: "Email is required.",
      password: "Password is required.",
    },

    properties: {
      email: "Please enter a valid email address.",
      password:
        "Password must contain at least 6 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const changePasswordSchema = {
  type: "object",

  properties: {
    oldPassword: {
      type: "string",
      minLength: 6,
    },

    newPassword: {
      type: "string",
      minLength: 6,
      maxLength: 20,
    },

    confirmPassword: {
      type: "string",
      minLength: 6,
      maxLength: 20,
    },
  },

  required: [
    "oldPassword",
    "newPassword",
    "confirmPassword",
  ],

  additionalProperties: false,

  errorMessage: {
    required: {
      oldPassword:
        "Old password is required.",
      newPassword:
        "New password is required.",
      confirmPassword:
        "Confirm password is required.",
    },

    properties: {
      oldPassword:
        "Old password must be at least 6 characters.",

      newPassword:
        "New password must be between 6 and 20 characters.",

      confirmPassword:
        "Confirm password must be between 6 and 20 characters.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;



export const updateProfileSchema = {
  type: "object",

  properties: {
    name: {
      type: "string",
      minLength: 3,
      maxLength: 100,
    },

    email: {
      type: "string",
      format: "email",
    },
  },

  required: [],

  additionalProperties: false,

  errorMessage: {
    properties: {
      name:
        "Name must be between 3 and 100 characters.",

      email:
        "Please enter a valid email address.",
    },

    additionalProperties:
      "Extra fields are not allowed.",
  },
} as const;

