import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Resume } from './entities/resume.entity';
import { User } from 'src/users/entities/user.entity';
import { JobPost } from 'src/job-post/entities/job-post.entity';
import * as fs from 'fs';
import * as pdfParse from 'pdf-parse';
import { GoogleGenAI } from '@google/genai';
import { ConfigService } from '@nestjs/config';

export interface ResumeAnalysisResult {
  matchScore: number;
  matchedSkills: string[];
  missingSkills: string[];
  summary: string;
}

@Injectable()
export class ResumeService {
  private gemini: GoogleGenAI;

  constructor(
    @InjectRepository(Resume)
    private resumeRepo: Repository<Resume>,

    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(JobPost)
    private jobRepo: Repository<JobPost>,

    private configService: ConfigService,
  ) {
    this.gemini = new GoogleGenAI({
      apiKey: this.configService.get<string>('GEMINI_API_KEY'),
    });
  }

  async analyzeResume(
    filePath: string,
    userId: string,
    jobPostId: number,
  ): Promise<ResumeAnalysisResult> {
    const user = await this.userRepo.findOne({ where: { id: userId } });
    const job = await this.jobRepo.findOne({ where: { id: jobPostId } });

    if (!user || !job) {
      throw new NotFoundException('User or Job not found');
    }

    const pdfBuffer = fs.readFileSync(filePath);
    const parsedText = (await pdfParse(pdfBuffer)).text;
    console.log('📝 RESUME TEXT:\n', parsedText);

    const prompt = `
You are a highly specialized technical recruiter.

Here is a resume:
"""
${parsedText}
"""

Here is the job post:
Title: ${job.title}
Description: ${job.description}

Evaluate the resume against the job post using the following criteria:
- Match score from 0 to 100
- List the most relevant matched skills from the resume
- List key missing skills not found in the resume but are relevant to the job
- Write a brief professional summary about the candidate’s suitability

Respond ONLY in the following JSON format:

{
  "matchScore": number (0-100),
  "matchedSkills": [ "skill1", "skill2", ... ],
  "missingSkills": [ "skill1", "skill2", ... ],
  "summary": "string"
}
    `.trim();

    let analysisRaw: string;

    try {
      const res = await this.gemini.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      });

      analysisRaw = res.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
      console.log('🤖 Gemini response raw:\n', analysisRaw);
    } catch (err) {
      console.error('Gemini error:', err);
      throw new InternalServerErrorException('AI analysis failed');
    }

    // Clean Markdown formatting from Gemini (```json ... ```)
    const cleaned = analysisRaw
      .replace(/```json/i, '')
      .replace(/```/g, '')
      .trim();

    let analysisJson: ResumeAnalysisResult;

    try {
      analysisJson = JSON.parse(cleaned) as ResumeAnalysisResult;
    } catch (err) {
      console.error('❌ Failed to parse Gemini response:', err);
      analysisJson = {
        matchScore: 0,
        matchedSkills: [],
        missingSkills: [],
        summary: 'Could not parse AI response.',
      };
    }

    const resume = this.resumeRepo.create({
      user,
      jobPost: job,
      url: filePath,
      parsedText,
      analysis: JSON.stringify(analysisJson),
    });

    await this.resumeRepo.save(resume);
    return analysisJson;
  }
}
