const { z } = require("zod");

/*
|--------------------------------------------------------------------------
| Constants
|--------------------------------------------------------------------------
*/

const NAME_MIN_LENGTH = 2;
const NAME_MAX_LENGTH = 50;
const PASSWORD_MIN_LENGTH = 8;
const PASSWORD_MAX_LENGTH = 128;

/*
|--------------------------------------------------------------------------
| Reusable Fields
|--------------------------------------------------------------------------
*/

const nameField = z
  .string({
    required_error: "Name is required",
    invalid_type_error: "Name must be a string",
  })
  .trim()
  .min(NAME_MIN_LENGTH, `Name must be at least ${NAME_MIN_LENGTH} characters`)
  .max(NAME_MAX_LENGTH, `Name cannot exceed ${NAME_MAX_LENGTH} characters`);

const emailField = z
  .string({
    required_error: "Email is required",
  })
  .trim()
  .toLowerCase()
  .email("Please provide a valid email address");

const passwordField = z
  .string({
    required_error: "Password is required",
  })
  .min(
    PASSWORD_MIN_LENGTH,
    `Password must be at least ${PASSWORD_MIN_LENGTH} characters`,
  )
  .max(
    PASSWORD_MAX_LENGTH,
    `Password cannot exceed ${PASSWORD_MAX_LENGTH} characters`,
  )
  .regex(/^(?=.*[a-z])/, "Password must contain at least one lowercase letter")
  .regex(/^(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
  .regex(/^(?=.*\d)/, "Password must contain at least one number")
  .regex(
    /^(?=.*[@$!%*?&])/,
    "Password must contain at least one special character",
  );

/*
|--------------------------------------------------------------------------
| Signup
|--------------------------------------------------------------------------
*/

const signupSchema = z
  .object({
    name: nameField,

    email: emailField,

    password: passwordField,

    confirmPassword: z.string({
      required_error: "Confirm password is required",
    }),
  })
  .strict()
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

const loginSchema = z
  .object({
    email: emailField,

    password: z
      .string({
        required_error: "Password is required",
      })
      .min(1, "Password is required"),
  })
  .strict();

/*
|--------------------------------------------------------------------------
| Forgot Password
|--------------------------------------------------------------------------
*/

const forgotPasswordSchema = z
  .object({
    email: emailField,
  })
  .strict();

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/

const resetPasswordSchema = z
  .object({
    token: z
      .string({
        required_error: "Reset token is required",
      })
      .min(1),

    password: passwordField,

    confirmPassword: z.string({
      required_error: "Confirm password is required",
    }),
  })
  .strict()
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

/*
|--------------------------------------------------------------------------
| Change Password
|--------------------------------------------------------------------------
*/

const changePasswordSchema = z
  .object({
    currentPassword: z.string(),

    newPassword: passwordField,

    confirmPassword: z.string(),
  })
  .strict()
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

module.exports = {
  signupSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
};
