import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Product } from '../../../models/product';
import { ProductService } from '../../../services/product.service';

@Component({
  selector: 'app-product-form-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-form-page.component.html',
  styleUrl: './product-form-page.component.scss'
})
export class ProductFormPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productService = inject(ProductService);

  readonly currentProduct = this.route.snapshot.data['product'] as Product | undefined;

  readonly form = this.formBuilder.group({
    id: [this.currentProduct?.id ?? 0],
    name: [this.currentProduct?.name ?? '', [Validators.required, Validators.minLength(3)]],
    price: [this.currentProduct?.price ?? 0, [Validators.required, Validators.min(1)]],
    category: [this.currentProduct?.category ?? ''],
    image: [this.currentProduct?.image ?? ''],
    description: [this.currentProduct?.description ?? '', [Validators.required, Validators.minLength(10)]]
  });

  get isEditMode(): boolean {
    return !!this.currentProduct;
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.form.get(fieldName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const savedProduct = this.productService.upsertProduct(this.form.getRawValue() as Product);
    this.router.navigate(['/products', savedProduct.id]);
  }

  delete(): void {
    if (!this.currentProduct) {
      return;
    }

    const shouldDelete = confirm('Delete this product?');

    if (!shouldDelete) {
      return;
    }

    this.productService.deleteProduct(this.currentProduct.id);
    this.router.navigate(['/products']);
  }
}