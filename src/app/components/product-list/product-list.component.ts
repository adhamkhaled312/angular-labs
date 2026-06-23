import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  standalone: true,
  imports: [CommonModule],
})
export class ProductListComponent {
  @Input() products: Product[] = [];

  selectedProduct: Product | null = null;

  constructor(private cartService: CartService) {}

  selectProduct(product: Product) {
    this.selectedProduct = product;
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}