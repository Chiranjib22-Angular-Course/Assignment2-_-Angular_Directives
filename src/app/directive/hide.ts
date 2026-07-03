import { Directive, Input, OnChanges, OnInit, TemplateRef, ViewContainerRef } from '@angular/core';
import { Book } from '../book-list/book.model';

interface BookContext {
  $implicit: string;
}

@Directive({
  selector: '[bookHide]',
})
export class Hide implements OnChanges {
  @Input() bookHide!: boolean;

  constructor(
    private viewContainerRef: ViewContainerRef,
    private templateRef: TemplateRef<BookContext>,
  ) {}

  ngOnChanges(): void {
    this.render();
  }

  render() {
    this.viewContainerRef.clear();
    if (!this.bookHide) {
      this.viewContainerRef.createEmbeddedView(this.templateRef);
    }
  }
}
