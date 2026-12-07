import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Student } from '../../interfaces/student';
import { StudentService } from '../../services/student-service';
import { CourseService } from '../../services/course-service';

@Component({
  selector: 'app-student-modification-component',
  imports: [],
  templateUrl: './student-modification-component.html',
  styleUrl: './student-modification-component.css',
})
export class StudentModificationComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private studentService = inject(StudentService);
  private courseService = inject(CourseService);
  id = 0;
  student?: Student;
  courses: { id: number; title: string; courseNb: number }[] = [];

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.id = Number(params['id']);
      this.student = this.studentService.getStudent(this.id);
      this.courses = this.courseService.getStudentCourses(this.student!);
    });
  }
}
