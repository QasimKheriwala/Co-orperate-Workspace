import { Controller, Get, Param } from '@nestjs/common';
import { ActivityService } from './activity.service';

@Controller('activity')
export class ActivityController {

  constructor(private service: ActivityService) {}

  @Get(':projectId')
  get(@Param('projectId') projectId: string) {
    return this.service.getByProject(projectId);
  }
}
