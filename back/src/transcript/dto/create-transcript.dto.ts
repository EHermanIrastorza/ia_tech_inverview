import { IsString, IsOptional, IsObject } from 'class-validator';

export class CreateTranscriptDto {
  @IsString()
  content: string;

  @IsOptional()
  @IsObject()
  segments?: Record<string, any>;

  @IsString()
  interviewId: string;
}
