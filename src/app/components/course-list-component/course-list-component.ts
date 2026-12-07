import { Component, inject } from '@angular/core';
import { CourseService } from '../../services/course-service';

@Component({
  selector: 'app-course-list-component',
  imports: [],
  templateUrl: './course-list-component.html',
  styleUrl: './course-list-component.css',
})
export class CourseListComponent {
  private readonly courseService = inject(CourseService);
  courses = this.courseService.getCourses();
}
