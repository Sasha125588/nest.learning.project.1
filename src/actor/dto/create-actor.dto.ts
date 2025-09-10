import { IsNotEmpty, IsString, IsUUID, Length } from 'class-validator';

export class CreateActorDto {
  @IsString()
  @IsNotEmpty()
  @Length(2, 50)
  name: string;
}
