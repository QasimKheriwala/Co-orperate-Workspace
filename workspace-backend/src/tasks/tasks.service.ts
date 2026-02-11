import { Injectable } from '@nestjs/common';
import { TasksRepository } from './tasks.repository';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class TasksService {

  constructor(
    private repo: TasksRepository,
    private activity: ActivityService,
  ) {}

  create(dto: any) {
    const task = this.repo.create(dto);

    console.log('LOGGING ACTIVITY FOR', dto.projectId); // debug

    this.activity.log(dto.projectId, `Task created: ${task.title}`);

    return task;
  }


  findByProject(projectId: string) {
    return this.repo.findByProject(projectId);
  }

  updateStatus(id: string, status: string) {
    const task = this.repo.updateStatus(id, status);

    this.activity.log(task.projectId, `Task moved to ${status}: ${task.title}`);

    return task;
  }
}
