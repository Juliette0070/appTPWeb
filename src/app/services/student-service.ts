import { Injectable } from '@angular/core';
import { Student } from '../interfaces/student';

@Injectable({ providedIn: 'root' })
export class StudentService {
  readonly students: Student[] = [
    { id: 0, name: 'Alice', registrationNb: 1231861, courses: [{ id: 1 }, { id: 2 }, { id: 3 }] },
    { id: 1, name: 'Bob', registrationNb: 1231862, courses: [{ id: 1 }, { id: 2 }] },
    { id: 2, name: 'Charlie', registrationNb: 1231863, courses: [{ id: 1 }] },
    { id: 3, name: 'David', registrationNb: 1231864, courses: [{ id: 1 }, { id: 2 }, { id: 3 }] },
  ];

  getStudents(): Student[] {
    return this.students;
  }

  getStudent(id: number): Student | undefined {
    return this.students.find((student) => student.id === id);
  }
}
