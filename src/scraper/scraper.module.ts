import { Module } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Student } from '../students/students.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
  providers: [ScraperService],
  exports: [ScraperService],
})
export class ScraperModule {}
