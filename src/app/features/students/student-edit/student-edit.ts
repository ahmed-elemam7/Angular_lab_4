import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IStudent } from '../../../models/istudent';

@Component({
  selector: 'app-student-edit',
  imports: [FormsModule],
  templateUrl: './student-edit.html',
  styleUrl: './student-edit.css',
})
export class StudentEdit {
  student = input.required<IStudent>();
  studentUpdated = output<IStudent>();

  updateStudent() {
    this.studentUpdated.emit(this.student());
  }
}