import {
  IsBoolean,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
} from 'class-validator';

export class UpdateTaskDto {
  @IsString({ message: 'Task title' })
  @IsNotEmpty()
  @Length(2, 50)
  title: string;

  @IsBoolean({ message: 'Task isCompleted' })
  @IsOptional()
  isCompleted: boolean;
}
