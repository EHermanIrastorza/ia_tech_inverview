import { IsInt, IsObject, IsOptional, IsString, Min, Max } from 'class-validator';

export class CreateScoreDto {
  @IsInt()
  @Min(0)
  @Max(100)
  kendylScore: number;

  @IsObject()
  breakdown: Record<string, number>; 

  @IsOptional()
  @IsString()
  summary?: string;

  @IsString()
  interviewId: string;
}
