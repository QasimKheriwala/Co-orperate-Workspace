import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ProjectsModule } from './projects/projects.module';
import { TasksModule } from './tasks/tasks.module';
import { CommentsModule } from './comments/comments.module';
import { FilesModule } from './files/files.module';
import { ActivityModule } from './activity/activity.module';
import { UpdatesModule } from './updates/updates.module';


@Module({
  imports: [
    // ⭐ expose uploads folder publicly
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'uploads'),
      serveRoot: '/uploads',
    }),

    AuthModule,
    UsersModule,
    ProjectsModule,
    TasksModule,
    CommentsModule,
    FilesModule,
    ActivityModule,
    UpdatesModule,
  ],
})
export class AppModule {}
