import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Icategory } from '../../../models/icategory';

@Component({
  selector: 'app-product-filter',
  imports: [FormsModule],
  templateUrl: './product-filter.html',
  styleUrl: './product-filter.css',
})
export class ProductFilter {
  categories = input<Icategory[]>([]);
  totalCartPrice = input<number>(0);

  categoryChanged = output<number>();

  selectedCatId: number = 0;

  changeCategory() {
    this.categoryChanged.emit(Number(this.selectedCatId));
  }
}