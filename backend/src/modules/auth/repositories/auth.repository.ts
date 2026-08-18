import { PrismaClient } from "../../../generated/prisma/client.js";

export class AuthRepository {
  constructor(private readonly prisma: PrismaClient) {}

  async findUserByEmail(email: string) {
    return this.prisma.user.findUnique({
      where: {
        email,
      },
    });
  }

  async createUser(data: {
    name: string;
    email: string;
    passwordHash: string;
  }) {
    return this.prisma.user.create({
      data,
    });
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  async createRefreshToken(data: {
    userId: string;
    hashedToken: string;
    expiresAt: Date;
  }) {
    return this.prisma.refreshToken.create({
      data,
    });
  }

  async findRefreshTokenByHash(hashedToken: string) {
    return this.prisma.refreshToken.findFirst({
      where: {
        hashedToken,
      },
    });
  }

  async deleteRefreshToken(id: string): Promise<boolean> {
    const result = await this.prisma.refreshToken.deleteMany({
      where: {
        id,
      },
    });

    return result.count > 0;
  }

  async deleteExpiredRefreshTokens() {
    return this.prisma.refreshToken.deleteMany({
      where: {
        expiresAt: {
          lt: new Date(),
        },
      },
    });
  }
}