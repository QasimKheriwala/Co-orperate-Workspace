import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { UpdatesService } from './updates.service';

@Controller('updates')
export class UpdatesController {
  constructor(private service: UpdatesService) {}

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Get(':projectId')
  getByProject(@Param('projectId') projectId: string) {
    return this.service.findByProject(projectId);
  }
}
