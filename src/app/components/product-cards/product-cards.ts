import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-product-cards',
  imports: [CommonModule],
  templateUrl: './product-cards.html',
  styleUrl: './product-cards.css',
})
export class ProductCards {
  products: any[] = [
    {
      id: 1,
      name: 'Smart Watch',
      price: 120,
      image: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp',
      inStock: true,
    },
    {
      id: 2,
      name: 'Classic Watch',
      price: 90,
      image: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp',
      inStock: false,
    },
    {
      id: 3,
      name: 'Sport Watch',
      price: 150,
      image: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp',
      inStock: true,
    },
  ];
}
