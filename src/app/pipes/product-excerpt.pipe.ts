import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'productExcerpt',
  standalone: true
})
export class ProductExcerptPipe implements PipeTransform {
  transform(value: string | null | undefined, limit = 90): string {
    if (!value) {
      return '';
    }

    return value.length > limit ? `${value.slice(0, limit).trimEnd()}...` : value;
  }
}