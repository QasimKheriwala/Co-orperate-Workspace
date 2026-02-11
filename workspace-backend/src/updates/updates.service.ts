import { Injectable } from '@nestjs/common';
import { UpdatesRepository } from './updates.repository';
import { ActivityService } from '../activity/activity.service';

@Injectable()
export class UpdatesService {

  constructor(
    private repo: UpdatesRepository,
    private activity: ActivityService,
  ) {}

  create(dto: any) {
    const update = this.repo.create(dto);

    this.activity.log(
      dto.projectId,
      `Added ${dto.type} update`
    );

    return update;
  }

  findByProject(projectId: string) {
    return this.repo.findByProject(projectId);
  }
}
