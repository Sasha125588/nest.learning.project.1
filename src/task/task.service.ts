import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskEntity } from './entities/task.entity';
import { In, Repository } from 'typeorm';
import { ActorEntity } from 'src/actor/entities/actor.entity';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(TaskEntity)
    private readonly taskRepository: Repository<TaskEntity>,
    @InjectRepository(ActorEntity)
    private readonly actorRepository: Repository<ActorEntity>,
  ) {}

  async getAll(): Promise<TaskEntity[]> {
    return await this.taskRepository.find();
  }

  async getById(taskId: string) {
    const task = await this.taskRepository.findOne({
      where: {
        id: taskId,
      },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  async create(dto: CreateTaskDto) {
    const { title, isCompleted, actorIds } = dto;

    const actors = await this.actorRepository.find({
      where: { id: In(actorIds) },
    });

    if (!actors) throw new NotFoundException('Actors not found');

    const task = this.taskRepository.create({
      title,
      isCompleted,
      actors,
    });

    return await this.taskRepository.save(task);
  }

  async update(taskId: string, dto: UpdateTaskDto) {
    const task = await this.getById(taskId);

    await this.taskRepository.update(task.id, dto);
  }

  async patch(taskId: string) {
    const task = await this.getById(taskId);

    return await this.taskRepository.update(taskId, {
      isCompleted: !task.isCompleted,
    });
  }

  async delete(taskId: string) {
    const task = await this.getById(taskId);

    await this.taskRepository.delete(task.id);

    return task.id;
  }
}
