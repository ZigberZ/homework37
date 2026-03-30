import { Injectable, ForbiddenException } from '@nestjs/common';
import { CreateTaskDto } from './create-task.dto';

@Injectable()
export class TasksService {
  async create(createTaskDto: CreateTaskDto, userId: string) {
    return {
      id: 'new-task-id',
      ...createTaskDto,
      userId,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findAll(userId: string) {
   
    return [
      {
        id: 'task-1',
        title: 'Sample Task',
        description: 'Sample description',
        completed: false,
        userId,
        boardId: 'board-1',
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];
  }

  async findOne(id: string, userId: string) {
    
    return {
      id,
      title: 'Sample Task',
      description: 'Sample description',
      completed: false,
      userId,
      boardId: 'board-1',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async update(id: string, updateTaskDto: any, userId: string, userRole: string) {
    
    const task = await this.findOne(id, userId);
    
    if (task.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('You can only update your own tasks');
    }

    return {
      id,
      ...updateTaskDto,
      userId: task.userId,
      boardId: task.boardId,
      updatedAt: new Date(),
    };
  }

  async remove(id: string, userId: string, userRole: string) {
   
    const task = await this.findOne(id, userId);
    
    if (task.userId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('You can only delete your own tasks');
    }

    return { id };
  }
}
