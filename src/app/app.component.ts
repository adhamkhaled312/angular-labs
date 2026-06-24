import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './components/product-list/product-list.component';
import { CartComponent } from './components/cart/cart.component';
import { Product } from './models/product';
import { FooterComponent } from "./components/footer/footer.component";
import { HeaderComponent } from "./components/header/header.component";
import { ProductService } from './services/product.service';
import { CartService } from './services/cart.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  standalone: true,
  imports: [CommonModule, ProductListComponent, CartComponent, FooterComponent, HeaderComponent],
})
export class AppComponent {
  title = 'my-website';

  private readonly productService = inject(ProductService);
  readonly cartService = inject(CartService);

  readonly products = this.productService.products;
  readonly productCount = this.productService.productCount;
  readonly loading = this.productService.loading;
  readonly error = this.productService.error;

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
  }
}