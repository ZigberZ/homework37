import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './create-task.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/enums/role.enum';
import { Authorized } from '../auth/decorators/authorized.decorator';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  async findAll(@Authorized('id') userId: string) {
    return this.tasksService.findAll(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Authorized('id') userId: string) {
    return this.tasksService.findOne(id, userId);
  }

  @Post()
  async create(@Body() createTaskDto: CreateTaskDto, @Authorized('id') userId: string) {
    return this.tasksService.create(createTaskDto, userId);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string, 
    @Body() updateTaskDto: any, 
    @Authorized('id') userId: string,
    @Authorized('role') userRole: string
  ) {
    return this.tasksService.update(id, updateTaskDto, userId, userRole);
  }

  @Delete(':id')
  async remove(
    @Param('id') id: string, 
    @Authorized('id') userId: string,
    @Authorized('role') userRole: string
  ) {
    return this.tasksService.remove(id, userId, userRole);
  }
}
