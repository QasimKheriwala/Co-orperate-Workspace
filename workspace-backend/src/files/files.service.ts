import { Injectable } from '@nestjs/common';
import { FilesRepository } from './files.repository';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class FilesService {

  constructor(
    private repo: FilesRepository,
    private activity: ActivityService,
  ) {}

  upload(dto: any) {
    const file = this.repo.create(dto);

    this.activity.log(
      dto.projectId,
      `File uploaded: ${dto.filename}`
    );

    return file;
  }

  findByTask(taskId: string) {
    return this.repo.findByTask(taskId);
  }
}
