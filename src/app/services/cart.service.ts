import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({ providedIn: 'root' })
export class CartService {

  items: CartItem[] = [];

  discount = 10;

  getItems(): CartItem[] {
    return this.items;
  }

  addToCart(product: Product): void {
    const existing = this.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  getItemTotal(item: CartItem): number {
    return item.product.price * item.quantity;
  }

  getTotalBeforeDiscount(): number {
    return this.items.reduce((sum, item) => sum + this.getItemTotal(item), 0);
  }

  getTotalAfterDiscount(): number {
    return this.getTotalBeforeDiscount() * (1 - this.discount / 100);
  }
}