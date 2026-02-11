import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TasksRepository } from './tasks.repository';
import { ActivityModule } from '../activity/activity.module';

@Module({
  imports: [ActivityModule], // ⭐ required
  controllers: [TasksController],
  providers: [TasksService, TasksRepository],
})
export class TasksModule {}
