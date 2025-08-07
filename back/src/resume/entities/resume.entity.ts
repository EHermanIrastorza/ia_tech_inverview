import { JobPost } from 'src/job-post/entities/job-post.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'resume' })
export class Resume {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  url: string;

  @Column({ type: 'text', nullable: true })
  analysis?: string;

  @Column({ type: 'text', nullable: true })
  parsedText?: string;

  @ManyToOne(() => JobPost, (jobPost) => jobPost.resumes, {})
  jobPost: JobPost;

  @ManyToOne(() => User, (user) => user.resumes, { eager: true })
  user: User;
}
