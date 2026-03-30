import { Injectable } from '@nestjs/common';

@Injectable()
export class BoardsService {
  async create(createBoardDto: any, userId: string) {
    return {
      id: 'new-board-id',
      title: createBoardDto.title,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async findAll(userId: string) {
    
    return [
      {
        id: 'board-1',
        title: 'Sample Board',
        userId,
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ];
  }

  async findOne(id: string, userId: string) {
 
    return {
      id,
      title: 'Sample Board',
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async update(id: string, updateBoardDto: any, userId: string) {
    return {
      id,
      title: updateBoardDto.title,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }

  async remove(id: string, userId: string) {
    return { id };
  }
}
