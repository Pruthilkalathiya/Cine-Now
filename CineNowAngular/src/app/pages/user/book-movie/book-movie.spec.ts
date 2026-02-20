import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookMovieComponent } from './book-movie';

describe('BookMovieComponent', () => {
  let component: BookMovieComponent;
  let fixture: ComponentFixture<BookMovieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookMovieComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(BookMovieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
