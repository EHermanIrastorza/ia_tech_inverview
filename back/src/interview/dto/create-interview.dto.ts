import { IsString, IsOptional, IsDateString } from 'class-validator';

export class CreateInterviewDto {
  @IsString()
  candidateId: string;

  @IsString()
  jobId: number;

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;
}
