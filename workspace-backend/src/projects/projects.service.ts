import { Inject, Injectable } from '@nestjs/common';
import * as projectsRepository from './projects.repository';

@Injectable()
export class ProjectsService {
  constructor(
    @Inject('ProjectsRepository')
    private repo: projectsRepository.ProjectsRepository,
  ) {}

  create(name: string, ownerId: string) {
    return this.repo.create({ name, ownerId });
  }

  myProjects(ownerId: string) {
    return this.repo.findByOwner(ownerId);
  }
}
