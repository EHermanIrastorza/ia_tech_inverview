import {
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
  Body,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { ResumeService, ResumeAnalysisResult } from './resume.service';
import { Express } from 'express';

@Controller('resumes')
export class ResumeController {
  constructor(private readonly resumeService: ResumeService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (_req, file, cb) => {
          const uniqueName = `${Date.now()}-${file.originalname}`;
          cb(null, uniqueName);
        },
      }),
    }),
  )
  async uploadResume(
    @UploadedFile() file: Express.Multer.File,
    @Body('jobPostId', ParseIntPipe) jobPostId: number, // 👈 force conversion to number
  ): Promise<ResumeAnalysisResult> {
    const userId = 'ea0e11b8-4381-4059-ba80-04f480ad8c54'; // for testing
    console.log('Uploaded file:', file);
    console.log('jobPostId:', jobPostId);
    return this.resumeService.analyzeResume(file.path, userId, jobPostId);
  }
}
