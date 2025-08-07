import { Interview } from 'src/interview/entities/interview.entity';
import { Resume } from 'src/resume/entities/resume.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'jobPost' })
export class JobPost {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 50 })
  title: string;

  @Column({ type: 'varchar', length: 500 })
  description: string;
  @OneToMany(() => Resume, (resume) => resume.jobPost)
  resumes: Resume[];

  @ManyToOne(() => User, (user) => user.job)
  postedBy: User;

  @OneToMany(() => Interview, (interview) => interview.job)
  interviews: Interview[];
}
