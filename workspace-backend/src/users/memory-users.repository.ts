import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { UsersRepository } from './users.repository';
import { db } from '../database/memory-db';

export type UserEntity = {
  id: string;
  name: string;
  email: string;
  password: string;
  role?: string;
};

@Injectable()
export class MemoryUsersRepository implements UsersRepository {

  findAll(): UserEntity[] {
    return db.users as UserEntity[];
  }

  findByEmail(email: string): UserEntity | undefined {
    return (db.users as UserEntity[]).find(u => u.email === email);
  }

  create(user: Omit<UserEntity, 'id'>): UserEntity {
    const newUser: UserEntity = {
      id: uuid(),
      ...user,
      role: user.role ?? 'member', // ✅ only once
    };

    (db.users as UserEntity[]).push(newUser);

    return newUser;
  }
}
