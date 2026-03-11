import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Carousel } from './components/carousel/carousel';
import { Footer } from './components/footer/footer';
import { ProductCards } from './components/product-cards/product-cards';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Carousel, Footer, ProductCards],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('landingPage');
}
