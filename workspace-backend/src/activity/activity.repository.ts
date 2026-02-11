import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class ActivityRepository {

  private logs: any[] = [];

  create(data: any) {
    const log = {
      id: randomUUID(),
      projectId: data.projectId,
      message: data.message,
      createdAt: new Date(),
    };

    this.logs.push(log);
    return log;
  }

  findByProject(projectId: string) {
    return this.logs
      .filter(l => l.projectId === projectId)
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }
}
