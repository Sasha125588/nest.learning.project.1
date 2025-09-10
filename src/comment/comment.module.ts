import { Module } from '@nestjs/common';
import { CommentService } from './comment.service';
import { CommentController } from './comment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CommentEntity } from './entities/comment.entity';
import { TaskService } from 'src/task/task.service';
import { TaskEntity } from 'src/task/entities/task.entity';
import { ActorEntity } from 'src/actor/entities/actor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CommentEntity, TaskEntity, ActorEntity])],
  controllers: [CommentController],
  providers: [CommentService, TaskService],
})
export class CommentModule {}
