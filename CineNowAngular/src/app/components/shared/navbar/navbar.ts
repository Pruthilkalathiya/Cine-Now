import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    HttpClientModule   // ✅ REQUIRED
  ],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit {

  role: string | null = null;

  private platformId = inject(PLATFORM_ID);

  constructor(
    private router: Router,
    private http: HttpClient   // ✅ REQUIRED
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      this.role = localStorage.getItem('role');

    }

  }

  logout() {

    this.http.post(
      'http://localhost:5000/api/logout',
      {},
      { withCredentials: true }
    ).subscribe({

      next: () => {

        localStorage.clear();

        this.router.navigate(['/login']);

      },

      error: () => {

        // fallback if server fails
        localStorage.clear();

        this.router.navigate(['/login']);

      }

    });

  }

}
