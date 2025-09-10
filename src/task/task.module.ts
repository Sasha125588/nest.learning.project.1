import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { ActorEntity } from 'src/actor/entities/actor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([TaskEntity, ActorEntity])],
  controllers: [TaskController],
  providers: [TaskService],
})
export class TaskModule {}
