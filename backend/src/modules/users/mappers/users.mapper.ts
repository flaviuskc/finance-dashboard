import { User } from "../../../generated/prisma/client.js";
import { UserResponse } from "../types/users.types.js";

export function toUserResponse(user: User): UserResponse {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}