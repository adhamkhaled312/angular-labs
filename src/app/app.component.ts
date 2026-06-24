import { Component } from '@angular/core';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart.component';
import { Product } from './models/product';
import { FooterComponent } from "./components/footer/footer.component";
import { HeaderComponent } from "./components/header/header.component";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
  imports: [ProductListComponent, CartComponent, FooterComponent, HeaderComponent],
})
export class AppComponent {
  products: Product[] = [
    { id: 1, name: 'Laptop',      price: 1000, description: '16GB RAM, 512GB SSD' },
    { id: 2, name: 'Phone',       price: 500,  description: '128GB, great camera' },
    { id: 3, name: 'Headphones',  price: 150,  description: 'Noise cancelling' },
  ];
}