import axios from 'axios';
import * as cheerio from 'cheerio';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from '../students/students.entity';

@Injectable()
export class ScraperService implements OnModuleInit {
  private readonly url = 'https://apl.hongik.ac.kr/lecture/dbms';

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
      const { data } = await axios.get(this.url);
      const $ = cheerio.load(data);

      const students = [];

      // PhD Students
      const phdHeader = $('h2:contains("PhD Students")');
      const phdList = phdHeader.next('ul');
      phdList.find('li').each((_, element) => {
        const student = this.parseStudentFromLi($, element, 'PhD');
        if (student) students.push(student);
      });

      // Master Students
      const masterHeader = $('h2:contains("Master Students")');
      const masterList = masterHeader.next('ul');
      masterList.find('li').each((_, element) => {
        const student = this.parseStudentFromLi($, element, 'Master');
        if (student) students.push(student);
      });

      // Undergraduate Students
      const undergradHeader = $('h2:contains("Undergraduate Students")');
      const undergradList = undergradHeader.next('ul');
      undergradList.find('li').each((_, element) => {
        const student = this.parseStudentFromLi($, element, 'Undergraduate');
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

  private parseStudentFromLi($: any, element: any, degree: string) {
    const p = $(element).find('p');
    const spans = p.find('span');
    const emailLink = p.find('a');

    // 이름 (첫 번째 span에서 이름 추출)
    const name = $(spans[0]).text().replace(',', '').trim();

    // 이메일 (a 태그에서 추출)
    const email = emailLink.text().trim();

    // 졸업연도 (두번째 span에서 졸업연도 추출)
    const yearText = $(spans[spans.length - 1]).text().trim();
    const year = parseInt(yearText.replace(',', '').trim());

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
