import { Directive, EmbeddedViewRef, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appShowIf]',
  standalone: true
})
export class ShowIfDirective {
  private hasView = false;
  private elseTemplateRef: TemplateRef<unknown> | null = null;
  private elseViewRef: EmbeddedViewRef<unknown> | null = null;

  constructor(
    private readonly templateRef: TemplateRef<unknown>,
    private readonly viewContainerRef: ViewContainerRef
  ) {}

  @Input()
  set appShowIf(condition: unknown) {
    if (condition) {
      if (!this.hasView) {
        this.viewContainerRef.clear();
        this.elseViewRef = null;
        this.viewContainerRef.createEmbeddedView(this.templateRef);
        this.hasView = true;
      }

      return;
    }

    this.viewContainerRef.clear();
    this.hasView = false;

    if (this.elseTemplateRef) {
      this.elseViewRef = this.viewContainerRef.createEmbeddedView(this.elseTemplateRef);
    }
  }

  @Input()
  set appShowIfElse(templateRef: TemplateRef<unknown> | null) {
    this.elseTemplateRef = templateRef;

    if (!this.hasView && templateRef) {
      this.viewContainerRef.clear();
      this.elseViewRef = this.viewContainerRef.createEmbeddedView(templateRef);
    }
  }
}