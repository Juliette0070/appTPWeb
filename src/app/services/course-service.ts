import { Injectable } from '@angular/core';
import { Course } from '../interfaces/course';
import { Student } from '../interfaces/student';

@Injectable({
  providedIn: 'root',
})

@Injectable({ providedIn: 'root' })
export class CourseService {
  readonly courses: Course[] = [
    { id: 0, title: 'Maths', courseNb: 1231861 },
    { id: 1, title: 'Informatique', courseNb: 1231862 },
    { id: 2, title: 'Physique', courseNb: 1231863 },
    { id: 3, title: 'Anglais', courseNb: 1231864 },
  ];

  getCourses(): Course[] {
    return this.courses;
  }

  getCourse(id: number): Course | undefined {
    return this.courses.find((course) => course.id === id);
  }

  getStudentCourses(student: Student): Course[] {
    const studentCourses: Course[] = [];
    for (const course of this.courses) {
      if (student.courses.some((c) => c.id === course.id)) {
        studentCourses.push(course);
      }
    }
    return studentCourses;
  }
}
