import { inject } from '@angular/core';
import { ResolveFn, Routes } from '@angular/router';
import { map } from 'rxjs';
import { Product } from './models/product';
import { ProductService } from './services/product.service';
import { ProductListPageComponent } from './components/pages/product-list-page/product-list-page.component';
import { ProductDetailPageComponent } from './components/pages/product-detail-page/product-detail-page.component';
import { ProductFormPageComponent } from './components/pages/product-form-page/product-form-page.component';

const productsResolver: ResolveFn<Product[]> = () => inject(ProductService).loadProducts();

const productResolver: ResolveFn<Product | undefined> = route => {
  const productService = inject(ProductService);
  const productId = Number(route.paramMap.get('id'));

  return productService.loadProducts().pipe(map(() => productService.getProductById(productId)));
};

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'products' },
  {
    path: 'products',
    component: ProductListPageComponent,
    resolve: { products: productsResolver }
  },
  {
    path: 'products/new',
    component: ProductFormPageComponent
  },
  {
    path: 'products/:id',
    component: ProductDetailPageComponent,
    resolve: { product: productResolver }
  },
  {
    path: 'products/:id/edit',
    component: ProductFormPageComponent,
    resolve: { product: productResolver }
  },
  { path: '**', redirectTo: 'products' }
];