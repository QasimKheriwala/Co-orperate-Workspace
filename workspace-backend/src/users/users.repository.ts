import { UserEntity } from './memory-users.repository';

export interface UsersRepository {
  findAll(): UserEntity[];
  findByEmail(email: string): UserEntity | undefined;
  create(user: Omit<UserEntity, 'id'>): UserEntity;
}
