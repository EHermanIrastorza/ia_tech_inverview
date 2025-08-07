import { JobPost } from 'src/job-post/entities/job-post.entity';
import { Question } from 'src/question/entities/question.entity';
import { Score } from 'src/score/entities/score.entity';
import { Transcript } from 'src/transcript/entities/transcript.entity';
import { User } from 'src/users/entities/user.entity';
import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'interviews' })
export class Interview {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, (user) => user.interview)
  candidate: User;

  @ManyToOne(() => JobPost, (job) => job.interviews)
  job: JobPost;

  @Column({ nullable: true })
  dailyRoomUrl: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  scheduledAt: Date;

  @Column({ default: 'pending' })
  status: 'pending' | 'in_progress' | 'completed';

  @OneToMany(() => Question, (questions) => questions.interview, {
    cascade: true,
  })
  questions: Question[];

  @OneToOne(() => Transcript, { nullable: true, cascade: true })
  @JoinColumn()
  transcript: Transcript;

  @OneToOne(() => Score, { nullable: true, cascade: true })
  @JoinColumn()
  score: Score;
}
