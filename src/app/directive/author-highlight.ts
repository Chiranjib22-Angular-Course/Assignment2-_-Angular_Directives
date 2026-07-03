import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[bookAuthorHighlight]',
  exportAs: 'authorHighlight',
})
export class AuthorHighlight {
  @Input() authorName!: string;
  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    this.applyStyle();
  }

  logAuthor(author: string) {
    console.log(`${author} logged!`);
  }

  applyStyle() {
    if (this.authorName.length > 15) {
      this.elementRef.nativeElement.style.color = 'blue';
    } else if (this.authorName.length > 8) {
      this.elementRef.nativeElement.style.color = 'orange';
    } else {
      this.elementRef.nativeElement.style.color = 'black';
    }
  }
}
