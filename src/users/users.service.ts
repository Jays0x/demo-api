import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async createUser(data: CreateUserDto) {
    return this.prisma.users.create({
      data,
    });
  }

  async getAllUsers() {
    return this.prisma.$queryRaw`
        SELECT * FROM user_list
    `;
  }

  async getUserById(id: number) {
    return this.prisma.users.findUnique({
      where: { id },
    });
  }
}
