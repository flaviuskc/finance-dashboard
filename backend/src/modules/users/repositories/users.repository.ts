import { PrismaClient } from "../../../generated/prisma/client.js";

export class UsersRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findUserById(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
      },
    });

    return user;
  }
}
