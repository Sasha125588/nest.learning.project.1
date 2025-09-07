import { Injectable, NotFoundException } from '@nestjs/common';
import { title } from 'process';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Injectable()
export class TaskService {
  private tasks = [
    {
      id: 1,
      title: 'hello',
      isCompleted: false,
    },
    {
      id: 2,
      title: 'Ldsaldsadl',
      isCompleted: true,
    },
  ];

  getAll() {
    return this.tasks;
  }

  getById(taskId: number) {
    const task = this.tasks.find((task) => task.id === taskId);

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    return task;
  }

  create(dto: CreateTaskDto) {
    const { title, tags } = dto;

    const newTask = {
      id: this.tasks.length + 1,
      title,
      tags,
      isCompleted: false,
    };

    this.tasks.push(newTask);

    return newTask;
  }

  update(taskId: number, dto: UpdateTaskDto) {
    const task = this.getById(taskId);

    Object.assign(task, dto);

    return task;
  }

  patch(taskId: number, dto: Partial<UpdateTaskDto>) {
    const task = this.getById(taskId);

    Object.assign(task, dto);

    return task;
  }

  delete(taskId: number) {
    const deletedTask = this.getById(taskId);

    this.tasks = this.tasks.filter((task) => task.id !== deletedTask.id);

    return deletedTask;
  }
}
