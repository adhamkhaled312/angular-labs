import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { catchError, finalize, of } from 'rxjs';
import { Product } from '../models/product';
import { FakeStoreProductDto } from '../dtos/product.dto';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'https://fakestoreapi.com/products';

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly productCount = computed(() => this.products().length);

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<FakeStoreProductDto[]>(this.apiUrl).pipe(
      catchError(() => {
        this.error.set('Unable to load products from Fake Store API.');
        return of([] as FakeStoreProductDto[]);
      }),
      finalize(() => this.loading.set(false))
    ).subscribe(apiProducts => {
      this.products.set(
        apiProducts.map(product => ({
          id: product.id,
          name: product.title,
          price: product.price,
          description: product.description,
          image: product.image,
          category: product.category
        }))
      );
    });
  }
}