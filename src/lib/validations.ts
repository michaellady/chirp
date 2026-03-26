import { z } from "zod";

export const RESERVED_USERNAMES = [
  "login",
  "signup",
  "api",
  "admin",
  "settings",
  "explore",
  "search",
  "notifications",
  "messages",
  "home",
  "about",
  "help",
];

export const signupSchema = z.object({
  name: z
    .string()
    .min(1, "Name is required")
    .max(50, "Name must be 50 characters or less"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .max(20, "Username must be 20 characters or less")
    .regex(
      /^[a-z0-9_]+$/,
      "Username can only contain lowercase letters, numbers, and underscores"
    )
    .refine(
      (val) => !RESERVED_USERNAMES.includes(val),
      "This username is reserved"
    ),
  email: z.string().email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(1, "Password is required"),
});

export const tweetSchema = z.object({
  content: z
    .string()
    .min(1, "Tweet cannot be empty")
    .max(280, "Tweet must be 280 characters or less"),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type TweetInput = z.infer<typeof tweetSchema>;
