import { z } from "zod";

export const currentUserResponseSchema = z.object({
  id: z.uuid("Invalid user ID"),
  name: z
    .string()
    .trim()
    .min(2, "Name must have at least 2 characters")
    .max(100, "Name must have at most 100 characters"),

  email: z
    .email("Invalid email address")
    .trim()
    .toLowerCase()
});

export type CurrentUserInput = z.infer<typeof currentUserResponseSchema>;