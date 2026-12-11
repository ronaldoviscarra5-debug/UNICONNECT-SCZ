import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InternshipsController } from './internships.controller';
import { InternshipsService } from './internships.service';
import { InternshipApplication } from './internship-application.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([InternshipApplication]),
  ],
  controllers: [InternshipsController],
  providers: [InternshipsService],
})
export class InternshipsModule {}