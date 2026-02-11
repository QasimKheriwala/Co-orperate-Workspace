import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  create(arg0: { name: string; email: string; password: any; role: string | undefined; }) {
    throw new Error('Method not implemented.');
  }

  private users = [
    { id: '1', name: 'Qasim', email: 'admin@test.com', password: '123456', role: 'admin' },
    { id: '2', name: 'John', email: 'john@test.com', password: '123456', role: 'member' },
    { id: '3', name: 'Alex', email: 'alex@test.com', password: '123456', role: 'member' },
  ];

  findAll() {
    return this.users;
  }

  findByEmail(email: string) {
    return this.users.find(u => u.email === email);
  }

  findById(id: string) {
    return this.users.find(u => u.id === id);
  }
}
