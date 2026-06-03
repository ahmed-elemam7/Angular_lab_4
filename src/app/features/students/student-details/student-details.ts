import { Component, input, output, signal } from '@angular/core';
import { IStudent } from '../../../models/istudent';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
  students = input<IStudent[]>([]);

  studentSelected = output<IStudent>();

  selectedStudentForDetails = signal<IStudent | null>(null);

  showDetails(student: IStudent) {
    this.selectedStudentForDetails.set(student);
  }

  editStudent(student: IStudent) {
    this.studentSelected.emit(student);
  }
}