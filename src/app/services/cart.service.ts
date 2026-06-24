import { HttpClient } from '@angular/common/http';
import { computed, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';
import { FakeStoreCartPayloadDto, FakeStoreCartResponseDto } from '../dtos/cart.dto';

@Injectable({ providedIn: 'root' })
export class ProductCartService {
  private readonly apiUrl = 'https://fakestoreapi.com/carts';

  readonly items = signal<CartItem[]>([]);
  readonly discount = signal(10);

  readonly totalBeforeDiscount = computed(() => {
    return this.items().reduce((sum, item) => sum + this.getItemTotal(item), 0);
  });

  readonly totalAfterDiscount = computed(() => {
    return this.totalBeforeDiscount() * (1 - this.discount() / 100);
  });

  constructor(private http: HttpClient) {}

  getItems(): CartItem[] {
    return this.items();
  }

  addToCart(product: Product): void {
    this.items.update(currentItems => {
      const existing = currentItems.find(item => item.product.id === product.id);

      if (existing) {
        return currentItems.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentItems, { product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, quantity: number): void {
    this.items.update(currentItems => {
      if (quantity <= 0) {
        return currentItems.filter(item => item.product.id !== productId);
      }

      return currentItems.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      );
    });
  }

  removeItem(productId: number): void {
    this.items.update(currentItems => currentItems.filter(item => item.product.id !== productId));
  }

  clearCart(): void {
    this.items.set([]);
  }

  getItemTotal(item: CartItem): number {
    return item.product.price * item.quantity;
  }

  loadCart(cartId: number): Observable<FakeStoreCartResponseDto> {
    return this.http.get<FakeStoreCartResponseDto>(`${this.apiUrl}/${cartId}`);
  }

  saveCart(userId = 1): Observable<FakeStoreCartResponseDto> {
    const payload: FakeStoreCartPayloadDto = {
      userId,
      date: new Date().toISOString(),
      products: this.items().map(item => ({
        productId: item.product.id,
        quantity: item.quantity
      }))
    };

    return this.http.post<FakeStoreCartResponseDto>(this.apiUrl, payload);
  }
}

export { ProductCartService as CartService };