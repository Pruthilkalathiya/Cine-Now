import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpdateMoviesComponent } from './update-movies';


describe('UpdateMoviesComponentc', () => {
  let component: UpdateMoviesComponent;
  let fixture: ComponentFixture<UpdateMoviesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpdateMoviesComponent] // standalone component
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateMoviesComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
