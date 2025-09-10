import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateActorDto } from './dto/create-actor.dto';
import { ActorEntity } from './entities/actor.entity';

@Injectable()
export class ActorService {
  constructor(
    @InjectRepository(ActorEntity)
    private readonly commentRepository: Repository<ActorEntity>,
  ) {}

  async create(dto: CreateActorDto) {
    const { name } = dto;

    const actor = this.commentRepository.create({ name });

    return this.commentRepository.save(actor);
  }
}
