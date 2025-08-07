import { Interview } from 'src/interview/entities/interview.entity';
import { JobPost } from 'src/job-post/entities/job-post.entity';
import { Resume } from 'src/resume/entities/resume.entity';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'users' })
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 50 })
  name: string;

  @Column({ type: 'varchar', length: 50, unique: true })
  email: string;

  @Column({ select: false })
  password: string;

  @OneToMany(() => JobPost, (job) => job.postedBy)
  job: JobPost[];

  @OneToOne(() => Resume, (resume) => resume.user)
  resume: Resume;

  @OneToMany(() => Resume, (resume) => resume.user)
  resumes: Resume[];

  @OneToMany(() => Interview, (interview) => interview.candidate)
  interview: Interview[];
}
