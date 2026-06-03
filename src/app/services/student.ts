import { Injectable } from '@angular/core';
import { IStudent } from '../models/istudent';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: IStudent[] = [
    { id: 1, name: 'Ahmed', age: 22 },
    { id: 2, name: 'Ali', age: 20 },
    { id: 3, name: 'Raneem', age: 21 }
  ];

  selectedStudent: IStudent | null = null;

  getStudents(): IStudent[] {
    return this.students;
  }

  addStudent(student: IStudent): boolean {
    const isExist = this.students.some(s => s.id === student.id);

    if (isExist) {
      return false;
    }

    this.students.push(student);
    return true;
  }

  selectStudent(student: IStudent): void {
    this.selectedStudent = { ...student };
  }

  updateStudent(student: IStudent): void {
    const index = this.students.findIndex(s => s.id === student.id);

    if (index !== -1) {
      this.students[index] = student;
    }

    this.selectedStudent = null;
  }
}