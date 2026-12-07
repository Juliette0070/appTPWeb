import { Component, inject } from '@angular/core';
import { StudentService } from '../../services/student-service';

@Component({
  selector: 'app-student-list-component',
  imports: [],
  templateUrl: './student-list-component.html',
  styleUrl: './student-list-component.css',
})
export class StudentListComponent {
  private readonly studentService = inject(StudentService);
  students = this.studentService.getStudents();
}
