import { IsString } from 'class-validator';

export class CreateResumeDto {
  @IsString()
  url: string;

  @IsString()
  parsedText: string;
}
