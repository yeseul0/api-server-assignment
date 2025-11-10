import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Student } from './students.entity';
import { RegisterStudentDto } from './dto/register-student.dto';

@Injectable()
export class StudentsService {
    constructor(
        @InjectRepository(Student)
        private studentRepository: Repository<Student>,
    ) {}

    //특정 이름을 가진 학생의 학위 유형 질의
    async getDegreeByName(name: string): Promise<string> {
        const students = await this.studentRepository.find({ where: { name } });

        if (students.length === 0) {
            return 'No such student';
        }
        if (students.length > 1 ) {
            return 'There are multiple students with the same name. Please provide an email address instead.';
        }
        return `${students[0].name} : ${students[0].degree}`;
    }

    //특정 이름을 가진 학생의 이메일 질의
    async getEmailByName(name: string): Promise<string> {
        const students = await this.studentRepository.find({ where: { name } });

        if (students.length === 0) {
            return 'No such student';
        }
        if (students.length > 1 ) {
            return 'There are multiple students with the same name. Please contact the administrator by phone.';
        }
        return `${students[0].name} : ${students[0].email}`;
    }

    //학위별 학생 수 통계
    async getStatByDegree(degree: string): Promise<string> {
        const count = await this.studentRepository.count({ where: { degree } });

        return `Number of ${degree}'s student : ${count}`;
    }

    //신규학생 등록
    async registerStudent(dto: RegisterStudentDto): Promise<string> {
        const existing = await this.studentRepository.findOne({ where: { email: dto.email } });

        if (existing) {
            return 'Already registered';
        }

        const newStudent = this.studentRepository.create( {
            name: dto.name,
            email: dto.email,
            graduation: dto.graduation,
            degree: 'Undergraduate',
        });
        await this.studentRepository.save(newStudent);
        return 'Registration successful';

    }
}
