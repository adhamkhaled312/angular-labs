import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightCard]',
  standalone: true
})
export class HighlightCardDirective {
  constructor(
    private readonly elementRef: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2
  ) {
    this.renderer.setStyle(this.elementRef.nativeElement, 'transition', 'transform 180ms ease, box-shadow 180ms ease');
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.elementRef.nativeElement, 'transform', 'translateY(-4px)');
    this.renderer.setStyle(this.elementRef.nativeElement, 'box-shadow', '0 24px 44px rgba(15, 23, 42, 0.14)');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.renderer.removeStyle(this.elementRef.nativeElement, 'transform');
    this.renderer.removeStyle(this.elementRef.nativeElement, 'box-shadow');
  }
}