import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IStudent } from '../../../models/istudent';

@Component({
  selector: 'app-student-add',
  imports: [FormsModule],
  templateUrl: './student-add.html',
  styleUrl: './student-add.css',
})
export class StudentAdd {
  studentAdded = output<IStudent>();

  studentId = 0;
  studentName = '';
  studentAge = 0;

  addStudent() {
    this.studentAdded.emit({
      id: this.studentId,
      name: this.studentName,
      age: this.studentAge
    });

    this.studentId = 0;
    this.studentName = '';
    this.studentAge = 0;
  }
}