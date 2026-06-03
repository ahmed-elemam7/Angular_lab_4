import { Component } from '@angular/core';
import { Students } from '../students/students';
import { Products } from '../products/products';

@Component({
  selector: 'app-home',
  imports: [ Students, Products ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
