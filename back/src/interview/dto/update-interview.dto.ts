import { IsIn } from 'class-validator';

export class updateInverviewDto {
  @IsIn(['pending', 'in_progress', 'completed'])
  status: 'pending' | 'in_progress' | 'completed';
}