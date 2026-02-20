import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddMovieComponent } from './add-movies';

describe('AddMovieComponent', () => {

  let component: AddMovieComponent;
  let fixture: ComponentFixture<AddMovieComponent>;

  beforeEach(async () => {

    await TestBed.configureTestingModule({
      imports: [AddMovieComponent] // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(AddMovieComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
