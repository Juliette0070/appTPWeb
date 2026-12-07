import { Routes } from '@angular/router';
import { StudentListComponent } from './components/student-list-component/student-list-component';
import { CourseListComponent } from './components/course-list-component/course-list-component';
import { StudentComponent } from './components/student-component/student-component';
import { StudentModificationComponent } from './components/student-modification-component/student-modification-component';

export const routes: Routes = [
    { path: 'students', component: StudentListComponent },
    { path: 'courses', component: CourseListComponent },
    { path: 'students/:id/modify', component: StudentModificationComponent },
    { path: 'students/:id', component: StudentComponent },
];
