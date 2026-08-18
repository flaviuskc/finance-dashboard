import type { User } from "../../../generated/prisma/client.js";
import type { AuthUser } from "../types/auth.types.js";

export function toUserResponse(user: User): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}