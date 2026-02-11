import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { CommentsService } from './comments.service';

@Controller('comments')
export class CommentsController {

  constructor(private service: CommentsService) {}

  @Post()
  create(@Body() body: any) {
    return this.service.create(body);
  }

  @Get(':taskId')
  findByTask(@Param('taskId') taskId: string) {
    return this.service.findByTask(taskId);
  }
}
