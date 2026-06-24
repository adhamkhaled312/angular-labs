import { Component, ElementRef, ViewChild, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.scss',
  standalone: true,
  imports: [CommonModule],
})
export class ProductListComponent {
  products = input<Product[]>([]);
  addToCart = output<Product>();

  selectedProduct = signal<Product | null>(null);
  @ViewChild('detailsCard') detailsCard?: ElementRef<HTMLElement>;

  selectProduct(product: Product) {
    this.selectedProduct.set(product);

    setTimeout(() => {
      this.detailsCard?.nativeElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  }

  handleAddToCart(product: Product) {
    this.addToCart.emit(product);
  }
}