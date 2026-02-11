import { Controller, Get, Post, Body, UseGuards, Req } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { JwtGuard } from '../auth/jwt.guard';
import { CreateProjectDto } from './dto/create-project.dto';

@Controller('projects')
@UseGuards(JwtGuard)
export class ProjectsController {
  constructor(private service: ProjectsService) {}

  @Post()
  create(@Body() dto: CreateProjectDto, @Req() req: any) {
    return this.service.create(dto.name, req.user.sub);
  }

  @Get()
  myProjects(@Req() req: any) {
    return this.service.myProjects(req.user.sub);
  }
}
