import { Controller, Get } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {

  constructor(private users: UsersService) {}

  @Get()
  getAll() {
    return this.users.findAll();
  }
}
