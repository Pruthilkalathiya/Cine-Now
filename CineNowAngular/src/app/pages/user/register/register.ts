import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  form = {
    username: '',
    email: '',
    password: '',
    cpassword: ''
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  handleSubmit() {

    if (this.form.password !== this.form.cpassword) {
      alert('Passwords do not match!');
      return;
    }

    const payload = {
      username: this.form.username,
      email: this.form.email,
      password: this.form.password
    };

    this.http.post<any>('/api/register', payload, { withCredentials: true })
      .subscribe({
        next: (data) => {
          alert(data.message);
          this.router.navigate(['/login']);
        },
        error: (err) => {
          alert(err.error?.message || 'Registration failed');
        }
      });
  }
}
