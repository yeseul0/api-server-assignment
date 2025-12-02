import { readFile } from 'fs/promises';
import { join } from 'path';
import * as cheerio from 'cheerio';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../students/students.entity';

@Injectable()
export class ScraperService implements OnModuleInit {
  private readonly htmlPath = join(__dirname, 'dbms.html');

  constructor(
    @InjectRepository(Student)
    private studentRepository: Repository<Student>,
  ) {}

  async onModuleInit() {
    console.log('🚀 서버 시작: 학생 데이터 스크래핑 시작...');
    try {
      await this.scrapeStudents();
      console.log('✅ 초기 스크래핑 완료');
    } catch (error) {
      console.error('❌ 초기 스크래핑 실패:', error.message);
    }
  }

  async scrapeStudents() {
    try {
      const data = await readFile(this.htmlPath, 'utf-8');
      const $ = cheerio.load(data);

      const students = [];

      // PhD Students
      const phdHeader = $('h2:contains("PhD Students")');
      const phdTable = phdHeader.next('table');
      phdTable.find('tr').slice(1).each((_, element) => {
        const student = this.parseStudentFromRow($, element, 'PhD');
        if (student) students.push(student);
      });

      // Master Students
      const masterHeader = $('h2:contains("Master Students")');
      const masterTable = masterHeader.next('table');
      masterTable.find('tr').slice(1).each((_, element) => {
        const student = this.parseStudentFromRow($, element, 'Master');
        if (student) students.push(student);
      });

      // Undergraduate Students
      const undergradHeader = $('h2:contains("Undergraduate Students")');
      const undergradTable = undergradHeader.next('table');
      undergradTable.find('tr').slice(1).each((_, element) => {
        const student = this.parseStudentFromRow($, element, 'Undergraduate');
        if (student) students.push(student);
      });

      for (const student of students) {
        await this.saveStudent(student);
      }
      return null;
    } catch (error) {
      console.error('Scraping error:', error.message);
      throw error;
    }
  }

  private parseStudentFromRow($: any, element: any, degree: string) {
    const tds = $(element).find('td');

    // Name (첫 번째 td)
    const name = $(tds[0]).text().trim();

    // Email (두 번째 td)
    const email = $(tds[1]).text().trim();

    // Year (세 번째 td)
    const yearText = $(tds[2]).text().trim();
    const year = parseInt(yearText);

    if (name && email && !isNaN(year)) {
      return {
        name,
        email,
        degree,
        graduation: year,
      };
    }

    return null;
  }

  private async saveStudent(student: Omit<Student, 'sid'>): Promise<boolean> {
    const existing = await this.studentRepository.findOne({ where: { email: student.email } });

    if (existing) {
        throw new Error('Student already exists');
    }

    await this.studentRepository.save(student);
    return true;
  }

}
