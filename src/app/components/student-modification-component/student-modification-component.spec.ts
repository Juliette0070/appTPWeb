import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StudentModificationComponent } from './student-modification-component';

describe('StudentModificationComponent', () => {
  let component: StudentModificationComponent;
  let fixture: ComponentFixture<StudentModificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StudentModificationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StudentModificationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
