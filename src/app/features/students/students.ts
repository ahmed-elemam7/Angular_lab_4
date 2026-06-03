import { Component, inject } from '@angular/core';
import { IStudent } from '../../models/istudent';
import { StudentService } from '../../services/student';
import { StudentAdd } from './student-add/student-add';
import { StudentDetails } from './student-details/student-details';
import { StudentEdit } from './student-edit/student-edit';

@Component({
  selector: 'app-students',
  imports: [StudentAdd, StudentDetails, StudentEdit],
  templateUrl: './students.html',
  styleUrl: './students.css',
})
export class Students {
  studentService = inject(StudentService);

  get students(): IStudent[] {
    return this.studentService.getStudents();
  }

  get selectedStudent(): IStudent | null {
    return this.studentService.selectedStudent;
  }

  addStudent(student: IStudent) {
    const added = this.studentService.addStudent(student);

    if (!added) {
      alert('ID already exists');
    }
  }

  selectStudent(student: IStudent) {
    this.studentService.selectStudent(student);
  }

  updateStudent(student: IStudent) {
    this.studentService.updateStudent(student);
  }
}