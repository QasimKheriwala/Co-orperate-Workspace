import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class CommentsRepository {

  private comments: any[] = [];

  create(data: any) {
    const comment = {
      id: randomUUID(),
      taskId: data.taskId,
      projectId: data.projectId,
      message: data.message,
      createdAt: new Date(),
    };

    this.comments.push(comment);
    return comment;
  }

  findByTask(taskId: string) {
    return this.comments.filter(c => c.taskId === taskId);
  }
}
