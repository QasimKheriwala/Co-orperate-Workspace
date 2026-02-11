import {
  Injectable,
  UnauthorizedException,
  ConflictException,
} from '@nestjs/common';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwt: JwtService,
  ) {}

  async register(
    name: string,
    email: string,
    password: string,
    role?: string,
  ) {
    const exists = this.usersService.findByEmail(email);
    if (exists) throw new ConflictException('Email already exists');

    const hashed = await bcrypt.hash(password, 10);

    return this.usersService.create({
      name,
      email,
      password: hashed,
      role,
    });
  }

  async login(email: string, password: string) {
    const user = this.usersService.findByEmail(email);
    if (!user) throw new UnauthorizedException();

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new UnauthorizedException();

    const token = this.jwt.sign({
      sub: user.id,
      email: user.email,
      role: user.role, // ⭐ include role in JWT
    });

    return { accessToken: token };
  }
}
