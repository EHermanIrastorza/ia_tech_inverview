import { Interview } from "src/interview/entities/interview.entity";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'questions' })
export class Question {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  content: string;

  @Column({ nullable: true })
  response: string;

  @ManyToOne(() => Interview, (interview) => interview.questions)
  interview: Interview;
}
