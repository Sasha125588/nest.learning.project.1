import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
} from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';

@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get()
  getAll() {
    return this.taskService.getAll();
  }

  @Get('/:id')
  getById(@Param('id') taskId: string) {
    return this.taskService.getById(+taskId);
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.taskService.create(dto);
  }

  @Put('/:id')
  update(@Param('id') taskId: string, @Body() dto: UpdateTaskDto) {
    return this.taskService.update(+taskId, dto);
  }

  @Patch('/:id')
  patch(@Param('id') taskId: string, @Body() dto: Partial<UpdateTaskDto>) {
    return this.taskService.patch(+taskId, dto);
  }

  @Delete('/:id')
  delete(@Param('id') taskId: string) {
    return this.taskService.delete(+taskId);
  }
}
