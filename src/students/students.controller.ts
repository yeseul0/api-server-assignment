import { Controller, Get, Put, Query, Body, HttpException, HttpStatus, Req } from '@nestjs/common';
import { StudentsService } from './students.service';
import { RegisterStudentDto } from './dto/register-student.dto';
import type { Request } from 'express';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  // (1) GET /students/degree?name=Michael
  @Get('degree')
  async getDegree(@Query('name') name: string): Promise<string> {
    if (!name) {
      throw new HttpException('Name parameter is required', HttpStatus.BAD_REQUEST);
    }
    return await this.studentsService.getDegreeByName(name);
  }

  // (2) GET /students/email?name=Michael
  @Get('email')
  async getEmail(@Query('name') name: string): Promise<string> {
    if (!name) {
      throw new HttpException('Name parameter is required', HttpStatus.BAD_REQUEST);
    }
    return await this.studentsService.getEmailByName(name);
  }

  // (3) GET /students/stat?degree=Master
  @Get('stat')
  async getStat(@Query('degree') degree: string): Promise<string> {
    if (!degree) {
      throw new HttpException('Degree parameter is required', HttpStatus.BAD_REQUEST);
    }
    return await this.studentsService.getStatByDegree(degree);
  }

  // (4) PUT /students/register
  @Put('register')
  async register(@Req() req: Request, @Body() dto: any): Promise<string> {
    console.log('=== DEBUG ===');
      console.log('Request body:', req.body);
      console.log('Request headers:', req.headers);
      console.log('dto:', dto);
      console.log('dto type:', typeof dto);
      console.log('============');

    if (!dto.name || !dto.email || !dto.graduation) {
      throw new HttpException('Name, email, and graduation are required', HttpStatus.BAD_REQUEST);
    }
    return await this.studentsService.registerStudent(dto);
  }
}
