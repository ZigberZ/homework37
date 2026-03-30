import { Controller, Get, Param, Request } from '@nestjs/common';
import { UsersService } from './users.service';
import { Authorized } from '../auth/decorators/authorized.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getMe(@Authorized('id') userId: string) {
    return this.usersService.findMe(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }
}
