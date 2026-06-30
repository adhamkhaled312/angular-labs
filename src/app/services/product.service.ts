import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { catchError, finalize, map, Observable, of, tap } from 'rxjs';
import { Product } from '../models/product';
import { FakeStoreProductDto } from '../dtos/product.dto';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly apiUrl = 'https://fakestoreapi.com/products';
  private readonly loaded = signal(false);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly productCount = computed(() => this.products().length);

  constructor(private http: HttpClient) {}

  loadProducts(force = false): Observable<Product[]> {
    if (this.loaded() && !force) {
      return of(this.products());
    }

    this.loading.set(true);
    this.error.set(null);

    return this.http.get<FakeStoreProductDto[]>(this.apiUrl).pipe(
      map(apiProducts => apiProducts.map(product => ({
        id: product.id,
        name: product.title,
        price: product.price,
        description: product.description,
        image: product.image,
        category: product.category
      }))),
      tap(products => {
        this.products.set(products);
        this.loaded.set(true);
      }),
      catchError(() => {
        this.error.set('Unable to load products from Fake Store API.');
        this.products.set([]);
        this.loaded.set(true);
        return of([] as Product[]);
      }),
      finalize(() => this.loading.set(false))
    );
  }

  getProductById(id: number): Product | undefined {
    return this.products().find(product => product.id === id);
  }

  upsertProduct(product: Product): Product {
    const savedProduct = {
      ...product,
      id: product.id > 0 ? product.id : this.getNextProductId()
    };

    this.products.update(currentProducts => {
      const exists = currentProducts.some(currentProduct => currentProduct.id === savedProduct.id);

      if (exists) {
        return currentProducts.map(currentProduct =>
          currentProduct.id === savedProduct.id ? savedProduct : currentProduct
        );
      }

      return [savedProduct, ...currentProducts];
    });

    this.loaded.set(true);
    return savedProduct;
  }

  deleteProduct(productId: number): void {
    this.products.update(currentProducts =>
      currentProducts.filter(product => product.id !== productId)
    );
  }

  private getNextProductId(): number {
    return this.products().reduce((maxId, product) => Math.max(maxId, product.id), 0) + 1;
  }
}