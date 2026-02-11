import { Injectable } from '@nestjs/common';
import { CommentsRepository } from './comments.repository';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class CommentsService {

  constructor(
    private repo: CommentsRepository,
    private activity: ActivityService,
  ) {}

  create(dto: any) {
    const comment = this.repo.create(dto);

    this.activity.log(dto.projectId, 'Comment added');

    return comment;
  }

  findByTask(taskId: string) {
    return this.repo.findByTask(taskId);
  }
}
