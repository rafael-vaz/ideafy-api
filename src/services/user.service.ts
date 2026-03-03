import { prismaClient } from "../../prisma/prisma";
import { CreateUserInput } from "../dtos/input/user.input";

export class UserService {
  async createUser(data: CreateUserInput) {
    const findUser = await prismaClient.user.findUnique({
      where: {
        email: data.email,
      },
    });
    if (findUser) throw new Error("Usuário já cadastrado!");
    return prismaClient.user.create({
      data: {
        name: data.name,
        email: data.email,
      },
    });
  }

  async findUser(id: string) {
    const user = await prismaClient.user.findUnique({
      where: {
        id,
      },
    });
    if (!user) throw new Error("User does not exist");
    return user;
  }
}
