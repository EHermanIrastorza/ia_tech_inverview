import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateJobPostDto } from './dto/create-job-post.dto';
import { UpdateJobPostDto } from './dto/update-job-post.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { JobPost } from './entities/job-post.entity';
import { User } from 'src/users/entities/user.entity';

@Injectable()
export class JobPostService {
  constructor(
    @InjectRepository(JobPost)
    private readonly jobPostRepository: Repository<JobPost>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async create(dto: CreateJobPostDto): Promise<JobPost> {
    const user = await this.userRepository.findOne({
      where: { id: String(dto.postedBy) },
    });
    if (!user) {
      throw new BadRequestException('User not found');
    }

    const job = this.jobPostRepository.create({
      title: dto.title,
      description: dto.description,
      postedBy: user,
    });

    return await this.jobPostRepository.save(job);
  }

  async findAll(): Promise<JobPost[]> {
    return await this.jobPostRepository.find();
  }

  // findAll() {
  //   return `This action returns all jobPost`;
  // }

  findOne(id: number) {
    return `This action returns a #${id} jobPost`;
  }

  update(id: number, updateJobPostDto: UpdateJobPostDto) {
    return `This action updates a #${id} jobPost`;
  }

  remove(id: number) {
    return `This action removes a #${id} jobPost`;
  }
}
