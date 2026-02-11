import { Module } from '@nestjs/common';
import { UpdatesController } from './updates.controller';
import { UpdatesService } from './updates.service';
import { UpdatesRepository } from './updates.repository';
import { ActivityModule } from '../activity/activity.module';

@Module({
  imports: [ActivityModule],
  controllers: [UpdatesController],
  providers: [UpdatesService, UpdatesRepository],
})
export class UpdatesModule {}
