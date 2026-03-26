"use server";

import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signupSchema, RESERVED_USERNAMES } from "@/lib/validations";

type SignupResult =
  | { success: true }
  | { error: string; fieldErrors?: Record<string, string[]> };

export async function signup(data: {
  name: string;
  username: string;
  email: string;
  password: string;
}): Promise<SignupResult> {
  // Validate input
  const result = signupSchema.safeParse(data);
  if (!result.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of result.error.issues) {
      const field = issue.path[0] as string;
      if (!fieldErrors[field]) fieldErrors[field] = [];
      fieldErrors[field].push(issue.message);
    }
    return { error: "Validation failed", fieldErrors };
  }

  const { name, username, email, password } = result.data;

  // Check reserved usernames
  if (RESERVED_USERNAMES.includes(username)) {
    return {
      error: "Validation failed",
      fieldErrors: { username: ["This username is reserved"] },
    };
  }

  // Hash password
  const passwordHash = await hash(password, 10);

  // Create user
  try {
    await prisma.user.create({
      data: {
        name,
        username,
        email,
        passwordHash,
      },
    });
    return { success: true };
  } catch (err: unknown) {
    // Handle Prisma unique constraint errors
    if (
      err &&
      typeof err === "object" &&
      "code" in err &&
      (err as { code: string }).code === "P2002"
    ) {
      const target = (err as { meta?: { target?: string[] } }).meta?.target;
      if (target?.includes("email")) {
        return {
          error: "An account with this email already exists",
          fieldErrors: { email: ["An account with this email already exists"] },
        };
      }
      if (target?.includes("username")) {
        return {
          error: "This username is already taken",
          fieldErrors: { username: ["This username is already taken"] },
        };
      }
      return { error: "An account with these details already exists" };
    }
    return { error: "Something went wrong. Please try again." };
  }
}
