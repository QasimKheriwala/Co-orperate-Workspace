import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class TasksRepository {
  private tasks: any[] = [];

  findByProject(projectId: string) {
    return this.tasks.filter(t => t.projectId === projectId);
  }

  create(data: any) {
    const task = {
      id: randomUUID(),
      title: data.title,
      status: 'todo',
      projectId: data.projectId,

      // ⭐ NEW
      assigneeId: data.assigneeId || null,
      createdAt: new Date(),
      completedAt: null,
    };

    this.tasks.push(task);
    return task;
  }

  updateStatus(id: string, status: string) {
    const task = this.tasks.find(t => t.id === id);
    if (!task) return;

    task.status = status;
    if (status === 'done') {
      task.completedAt = new Date();
    }

    return task;
  }

  findAll() {
    return this.tasks;
  }
}
