import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';

import { IProduct } from '../../models/iproduct';
import { Icategory } from '../../models/icategory';
import { ProductFilter } from './product-filter/product-filter';

@Component({
  selector: 'app-products',
  imports: [
    FormsModule,
    RatingModule,
    TagModule,
    ButtonModule,
    ProductFilter
  ],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  selectedCatId: number = 0;

  categories: Icategory[] = [
    { id: 1, name: 'Mobiles' },
    { id: 2, name: 'Laptops' },
    { id: 3, name: 'Tablets' }
  ];

  products: IProduct[] = [
    {
      id: 1,
      name: 'iPhone 15',
      price: 500,
      quantity: 5,
      catId: 1,
      imgUrl: 'https://picsum.photos/300/200',
      rating: 4
    },
    {
      id: 2,
      name: 'Samsung S24',
      price: 420,
      quantity: 3,
      catId: 1,
      imgUrl: 'https://picsum.photos/300/201',
      rating: 5
    },
    {
      id: 3,
      name: 'Dell Laptop',
      price: 350,
      quantity: 4,
      catId: 2,
      imgUrl: 'https://picsum.photos/300/202',
      rating: 3
    },
    {
      id: 4,
      name: 'Lenovo Laptop',
      price: 300,
      quantity: 2,
      catId: 2,
      imgUrl: 'https://picsum.photos/300/203',
      rating: 4
    },
    {
      id: 5,
      name: 'iPad',
      price: 280,
      quantity: 6,
      catId: 3,
      imgUrl: 'https://picsum.photos/300/204',
      rating: 5
    },
    {
      id: 6,
      name: 'Samsung Tablet',
      price: 250,
      quantity: 5,
      catId: 3,
      imgUrl: 'https://picsum.photos/300/205',
      rating: 4
    }

  ];

  cartProducts: IProduct[] = [];

  get filteredProducts(): IProduct[] {
    if (this.selectedCatId === 0) {
      return this.products;
    }

    return this.products.filter(product => product.catId === this.selectedCatId);
  }

  changeCategory(catId: number) {
    this.selectedCatId = catId;
  }

  addToCart(product: IProduct) {
    if (product.quantity <= 0) {
      return;
    }

    this.cartProducts.push({
      ...product,
      quantity: 1
    });

    product.quantity--;
  }

  get totalCartPrice(): number {
    return this.cartProducts.reduce((total, product) => {
      return total + product.price;
    }, 0);
  }

  getCategoryName(catId: number): string {
    const category = this.categories.find(cat => cat.id === catId);
    return category ? category.name : 'Unknown';
  }
}