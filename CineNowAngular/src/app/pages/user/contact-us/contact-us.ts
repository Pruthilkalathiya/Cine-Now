import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-us.html',
  styleUrls: ['./contact-us.css']
})
export class ContactUsComponent {

  form = {
    fullName: '',
    email: '',
    message: ''
  };

  handleSubmit() {
    console.log('Form Data:', this.form);
    alert('Message sent successfully!');
    
    // Reset form
    this.form = {
      fullName: '',
      email: '',
      message: ''
    };
  }
}
