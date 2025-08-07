import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: 'scores' })
export class Score {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int' })
  kendylScore: number;

  @Column({ type: 'jsonb' })
  breakdown: any; 

  @Column({ type: 'text', nullable: true })
  summary: string;
}
