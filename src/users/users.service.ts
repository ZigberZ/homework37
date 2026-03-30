import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  async findOne(id: string) {
    
    return {
      id,
      email: 'test@example.com',
      role: 'USER',
      boards: [],
      tasks: []
    };
  }

  async findMe(userId: string) {
   
    return {
      id: userId,
      email: 'test@example.com',
      role: 'USER',
      boards: [],
      tasks: []
    };
  }
}
