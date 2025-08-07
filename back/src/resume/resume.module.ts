import { Module } from '@nestjs/common';
import { ResumeService } from './resume.service';
import { ResumeController } from './resume.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Resume } from './entities/resume.entity';
import { User } from 'src/users/entities/user.entity';
import { JobPost } from 'src/job-post/entities/job-post.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Resume, User, JobPost])],

  controllers: [ResumeController],
  providers: [ResumeService],
})
export class ResumeModule {}
