import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { BoardsService } from './boards.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { Authorized } from '../auth/decorators/authorized.decorator';

@Controller('boards')
export class BoardsController {
  constructor(private readonly boardsService: BoardsService) {}

  @Get()
  async findAll(@Authorized('id') userId: string) {
    return this.boardsService.findAll(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Authorized('id') userId: string) {
    return this.boardsService.findOne(id, userId);
  }

  @Post()
  @Roles(Role.ADMIN)
  async create(@Body() createBoardDto: any, @Authorized('id') userId: string) {
    return this.boardsService.create(createBoardDto, userId);
  }

  @Patch(':id')
  @Roles(Role.ADMIN)
  async update(@Param('id') id: string, @Body() updateBoardDto: any, @Authorized('id') userId: string) {
    return this.boardsService.update(id, updateBoardDto, userId);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  async remove(@Param('id') id: string, @Authorized('id') userId: string) {
    return this.boardsService.remove(id, userId);
  }
}
