import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';

@Injectable()
export class FilesRepository {

  private files: any[] = [];

  create(data: any) {
    const file = {
      id: randomUUID(),
      taskId: data.taskId,
      filename: data.filename,
      path: data.path,
      projectId: data.projectId,
      createdAt: new Date(),
    };

    this.files.push(file);
    return file;
  }

  findByTask(taskId: string) {
    return this.files.filter(f => f.taskId === taskId);
  }
}
