// interview.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Interview } from './entities/interview.entity';
import { Repository } from 'typeorm';
import axios from 'axios';
import { ConfigService } from '@nestjs/config';
import { CreateInterviewDto } from './dto/create-interview.dto';
import { User } from 'src/users/entities/user.entity';
import { JobPost } from 'src/job-post/entities/job-post.entity';

@Injectable()
export class InterviewService {
  constructor(
    @InjectRepository(Interview)
    private interviewRepo: Repository<Interview>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(JobPost)
    private jobRepository: Repository<JobPost>,
    private configService: ConfigService,
  ) {}

  async createRoomForInterview(interviewId: number): Promise<Interview> {
    const interview = await this.interviewRepo.findOne({
      where: { id: interviewId },
    });

    if (!interview) throw new NotFoundException('Interview not found');

    // Si ya tiene sala creada, devolverla para no crear otra
    if (interview.dailyRoomUrl) {
      return interview;
    }

    const dailyApiKey = this.configService.get<string>('DAILY_API_KEY');

    const roomName = `interview-${interviewId}-${Date.now()}`;

    const response = await axios.post(
      'https://api.daily.co/v1/rooms',
      {
        properties: {
          enable_chat: true,
          start_video_off: false,
          // no incluyas enable_recording si tu plan no lo permite
        },
        name: roomName,
      },
      {
        headers: {
          Authorization: `Bearer ${dailyApiKey}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const roomUrl = response.data?.url;
    interview.dailyRoomUrl = roomUrl;

    return this.interviewRepo.save(interview);
  }
  async createInterview(dto: CreateInterviewDto): Promise<Interview> {
    const candidate = await this.userRepository.findOne({
      where: { id: dto.candidateId },
    });

    const job = await this.jobRepository.findOne({
      where: { id: dto.jobId },
    });

    if (!candidate || !job) {
      throw new NotFoundException('Candidate or job not found');
    }

    const interview = this.interviewRepo.create({
      candidate,
      job,
      scheduledAt: dto.scheduledAt ? new Date(dto.scheduledAt) : new Date(),
      status: 'pending',
    });
    console.log('Creating Daily room for interview ID:', interview);

    // Save the interview first
    const savedInterview = await this.interviewRepo.save(interview);

    // Create the Daily.co room and attach the URL
    return this.createRoomForInterview(savedInterview.id);
  }
}
