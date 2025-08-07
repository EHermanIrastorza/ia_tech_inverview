import { IsString, IsUUID, Length } from 'class-validator';

export class CreateJobPostDto {
  @IsString()
  @Length(3, 50)
  title: string;

  jobPostId: number;

  @IsString()
  @Length(10, 500)
  description: string;

  @IsUUID()
  postedBy: string;
}
