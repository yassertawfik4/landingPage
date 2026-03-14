import { Component } from '@angular/core';
import { ProductCards } from '../product-cards/product-cards';

@Component({
  selector: 'app-products',
  imports: [ProductCards],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {}
