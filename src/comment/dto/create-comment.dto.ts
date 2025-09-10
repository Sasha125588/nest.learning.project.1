import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

export class CreateCommentDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  text: string;

  @IsUUID('4')
  taskId: string;
}
