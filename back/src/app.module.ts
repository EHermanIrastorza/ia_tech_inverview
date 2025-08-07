import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import typeOrmConfig from './config/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { JobPostModule } from './job-post/job-post.module';
import { ResumeModule } from './resume/resume.module';
import { InterviewModule } from './interview/interview.module';
import { QuestionModule } from './question/question.module';
import { TranscriptModule } from './transcript/transcript.module';
import { ScoreModule } from './score/score.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [typeOrmConfig] }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const config = configService.get<TypeOrmModuleOptions>('typeorm');
        if (!config) {
          throw new Error('failed to load typeorm config');
        }
        return config;
      },
    }),

    JwtModule.register({
      global: true,
      signOptions: { expiresIn: '7d' },
      secret: process.env.JWT_SECRET,
    }),

    UsersModule,
    AuthModule,
    JobPostModule,
    ResumeModule,
    InterviewModule,
    QuestionModule,
    TranscriptModule,
    ScoreModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
