import { Module } from '@nestjs/common';
import { InterviewService } from './interview.service';
import { InterviewController } from './interview.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Interview } from './entities/interview.entity';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { JobPost } from 'src/job-post/entities/job-post.entity';
import { User } from 'src/users/entities/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Interview, User, JobPost]),
    HttpModule,
    ConfigModule,
  ],

  controllers: [InterviewController],
  providers: [InterviewService],
})
export class InterviewModule {}
