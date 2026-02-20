import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-events-upload-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './events-upload-form.html',
  styleUrls: ['./events-upload-form.css']
})
export class EventsUploadFormComponent {

  form: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      show_name: [''],
      place: [''],
      ticket_price: [''],
      genre: [''],
      category: [''],
      description: [''],
      show_image: [null]
    });
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    this.form.patchValue({ show_image: file });
  }

  onSubmit() {
    const formData = new FormData();
    Object.entries(this.form.value).forEach(([key, value]: any) => {
      if (value) formData.append(key, value);
    });

    this.http.post('/events', formData).subscribe({
      next: () => alert('Event Uploaded!'),
      error: () => alert('Upload failed')
    });
  }
}

