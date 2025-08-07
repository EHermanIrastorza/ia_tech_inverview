// interview.controller.ts
import { Body, Controller, Param, Post } from '@nestjs/common';
import { InterviewService } from './interview.service';
import { CreateInterviewDto } from './dto/create-interview.dto';

@Controller('interviews')
export class InterviewController {
  constructor(private readonly interviewService: InterviewService) {}

  @Post(':id/create-room')
  async createRoom(@Param('id') id: string) {
    console.log('Creating room for interview ID:', id);
    return this.interviewService.createRoomForInterview(Number(id));
  }
  @Post()
  async createInterview(@Body() dto: CreateInterviewDto) {
    return this.interviewService.createInterview(dto);
  }
}
