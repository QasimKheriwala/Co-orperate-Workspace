import { Injectable } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { db } from '../database/memory-db';
import { ProjectsRepository, ProjectEntity } from './projects.repository';

@Injectable()
export class MemoryProjectsRepository implements ProjectsRepository {

  create(project: Omit<ProjectEntity, 'id' | 'createdAt'>): ProjectEntity {
    const newProject: ProjectEntity = {
      id: uuid(),
      createdAt: new Date(),
      ...project,
    };

    db.projects.push(newProject);
    return newProject;
  }

  findByOwner(ownerId: string): ProjectEntity[] {
    return db.projects.filter(p => p.ownerId === ownerId);
  }
}

