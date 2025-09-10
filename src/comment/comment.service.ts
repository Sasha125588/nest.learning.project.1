import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CommentEntity } from './entities/comment.entity';
import { Repository } from 'typeorm';
import { CreateCommentDto } from './dto/create-comment.dto';
import { TaskService } from 'src/task/task.service';

@Injectable()
export class CommentService {
  constructor(
    @InjectRepository(CommentEntity)
    private readonly commentRepository: Repository<CommentEntity>,
    private readonly taskService: TaskService,
  ) {}

  async create(dto: CreateCommentDto) {
    const { taskId, text } = dto;
    const task = await this.taskService.getById(taskId);

    const comment = this.commentRepository.create({ text, task });

    return await this.commentRepository.save(comment);
  }
}
