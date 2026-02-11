import { Controller, Post, Get, Patch, Body, Param } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private service: TasksService) {}

  @Post()
  create(@Body() dto: any) {
    return this.service.create(dto);
  }

  @Get(':projectId')
  getByProject(@Param('projectId') projectId: string) {
    return this.service.findByProject(projectId);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: any,
  ) {
    return this.service.updateStatus(id, body.status);
  }
}
