import { Injectable } from '@nestjs/common';

@Injectable()
export class AuthService {
  async validateUser(email: string, password: string): Promise<any> {
    
    if (email === 'test@example.com' && password === 'password') {
      return {
        id: '1',
        email: 'test@example.com',
        role: 'USER'
      };
    }
    return null;
  }

  async login(user: any) {
   
    return {
      access_token: 'mock-jwt-token',
      refresh_token: 'mock-refresh-token',
    };
  }

  async refreshToken(refreshToken: string) {
    
    return {
      access_token: 'mock-new-jwt-token',
      refresh_token: 'mock-new-refresh-token',
    };
  }

  async register(userData: any) {
    
    return {
      id: 'new-user-id',
      email: userData.email,
      role: 'USER'
    };
  }
}
