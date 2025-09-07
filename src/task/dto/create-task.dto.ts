import {
  IsArray,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Length,
} from 'class-validator';
import { StartsWith } from '../decorators/starts-with.decorator';

export enum TaskTag {
  WORK = 'work',
  STUDY = 'study',
  HOME = 'home',
}

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @StartsWith('Task:', {})
  @Length(2, 50)
  title: string;

  @IsInt()
  @IsPositive({ message: 'priority positive number' })
  @IsOptional()
  priority: number;

  @IsArray()
  @IsEnum(TaskTag, { each: true })
  @IsOptional()
  tags: TaskTag[];
}
