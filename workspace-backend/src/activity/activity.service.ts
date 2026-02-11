import { Injectable } from '@nestjs/common';
import { ActivityRepository } from './activity.repository';

@Injectable()
export class ActivityService {

  constructor(private repo: ActivityRepository) {}

  log(projectId: string, message: string) {
    return this.repo.create({ projectId, message });
  }

  getByProject(projectId: string) {
    return this.repo.findByProject(projectId);
  }
}
