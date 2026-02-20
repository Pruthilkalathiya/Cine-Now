import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EventsUploadFormComponent } from './events-upload-form';

describe('EventsUploadForm', () => {
  let component: EventsUploadFormComponent;
  let fixture: ComponentFixture<EventsUploadFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventsUploadFormComponent]   // standalone component
    }).compileComponents();

    fixture = TestBed.createComponent(EventsUploadFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
