import { Component } from '@angular/core';
import { Carousel } from '../carousel/carousel';
import { ProductCards } from '../product-cards/product-cards';

@Component({
  selector: 'app-home',
  imports: [Carousel, ProductCards],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
