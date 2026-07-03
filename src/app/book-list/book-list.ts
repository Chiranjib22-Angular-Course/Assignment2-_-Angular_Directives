import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink, ɵEmptyOutletComponent } from '@angular/router';
import { DatePipe, NgIf, NgTemplateOutlet, NgForOf } from '@angular/common';
import { Book } from './book.model';
import { BooksService } from '../services/books.service';
import { delay } from 'rxjs';
import { Highlight } from '../directive/highlight';
import { Show } from '../directive/show';
import { AuthorHighlight } from '../directive/author-highlight';
import { Hide } from '../directive/hide';

@Component({
  selector: 'app-book-list',
  imports: [RouterLink, NgTemplateOutlet, Highlight, Show, AuthorHighlight, Hide, NgForOf, NgIf],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss',
})
export class BookList implements OnInit {
  books: Book[] = [];
  isLoading: boolean = true;

  constructor(
    private booksService: BooksService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.booksService
      .getAllBooks()
      .pipe(delay(5000))
      .subscribe((books) => {
        this.books = books;
        this.isLoading = false;
        this.cdr.detectChanges();
      });
  }

  get topRatedBooks(): Book[] {
    return this.books
      .filter((b) => b.rating && b.rating >= 4)
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
  }
}
