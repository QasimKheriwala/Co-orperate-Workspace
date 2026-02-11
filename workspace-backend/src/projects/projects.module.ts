import { Module } from '@nestjs/common';
import { ProjectsController } from './projects.controller';
import { ProjectsService } from './projects.service';
import { MemoryProjectsRepository } from './memory-projects.repository';

@Module({
  controllers: [ProjectsController],
  providers: [
    ProjectsService,
    {
      provide: 'ProjectsRepository',
      useClass: MemoryProjectsRepository,
    },
  ],
})
export class ProjectsModule {}
