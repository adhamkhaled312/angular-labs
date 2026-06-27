import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { ProductExcerptPipe } from '../../../pipes/product-excerpt.pipe';
import { HighlightCardDirective } from '../../../directives/highlight-card.directive';
import { ShowIfDirective } from '../../../directives/show-if.directive';

@Component({
  selector: 'app-product-list-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductExcerptPipe, HighlightCardDirective, ShowIfDirective],
  templateUrl: './product-list-page.component.html',
  styleUrl: './product-list-page.component.scss'
})
export class ProductListPageComponent {
  private readonly route = inject(ActivatedRoute);

  readonly products = (this.route.snapshot.data['products'] as Product[]) ?? [];

  trackById(_: number, product: Product): number {
    return product.id;
  }
}