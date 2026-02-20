import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyBookingComponent } from './my-booking';

describe('MyBookingComponent', () => {
  let component: MyBookingComponent;
  let fixture: ComponentFixture<MyBookingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyBookingComponent]  // standalone component import
    }).compileComponents();

    fixture = TestBed.createComponent(MyBookingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
