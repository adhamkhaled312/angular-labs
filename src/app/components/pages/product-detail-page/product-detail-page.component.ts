import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../models/product';
import { ProductExcerptPipe } from '../../../pipes/product-excerpt.pipe';
import { HighlightCardDirective } from '../../../directives/highlight-card.directive';

@Component({
  selector: 'app-product-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductExcerptPipe, HighlightCardDirective],
  templateUrl: './product-detail-page.component.html',
  styleUrl: './product-detail-page.component.scss'
})
export class ProductDetailPageComponent {
  private readonly route = inject(ActivatedRoute);

  readonly product = this.route.snapshot.data['product'] as Product | undefined;
}