import { Module } from '@nestjs/common';
import { FilesController } from './files.controller';
import { FilesService } from './files.service';
import { FilesRepository } from './files.repository';
import { ActivityModule } from '../activity/activity.module';

@Module({
  // MUST import for ActivityService
  imports: [ActivityModule],

  controllers: [FilesController],

  // MUST provide repo + service
  providers: [
    FilesService,
    FilesRepository,
  ],
})
export class FilesModule {}
