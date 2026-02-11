import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class UpdatesRepository {

  private updates: any[] = [];

  create(data: any) {
    const update = {
      id: randomUUID(),
      userId: data.userId,
      projectId: data.projectId,
      type: data.type,
      description: data.description,
      createdAt: new Date(),
    };

    this.updates.push(update);
    return update;
  }

  findByProject(projectId: string) {
    return this.updates
      .filter(u => u.projectId === projectId)
      .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
  }
}
