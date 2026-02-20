import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    HttpClientModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  API_URL = "http://localhost:5000";

  form = {
    email: '',
    password: ''
  };

  loading = false;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  handleSubmit() {

    if (!this.form.email || !this.form.password) {

      alert("Please fill all fields");

      return;

    }

    this.loading = true;

    this.http.post<any>(
      `${this.API_URL}/api/login`,
      this.form,
      { withCredentials: true }
    ).subscribe({

      next: (data) => {

        this.loading = false;

        // Clear old data
        localStorage.clear();

        // Save auth state
        localStorage.setItem('auth', 'true');
        localStorage.setItem('role', data.role);
        localStorage.setItem('username', data.username);

        alert(data.message);

        // Redirect based on role
        if (data.role === 'admin') {

          this.router.navigate(['/home-page']);

        } else {

          this.router.navigate(['/home-page']);

        }

      },

      error: (err) => {

        this.loading = false;

        alert(err.error?.message || "Login failed");

      }

    });

  }

}
