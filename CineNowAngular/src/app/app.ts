import { Component, OnInit, inject, PLATFORM_ID } from '@angular/core';
import { RouterOutlet, Router, NavigationEnd } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { filter } from 'rxjs/operators';

import { NavbarComponent } from './components/shared/navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NavbarComponent],
  template: `
    <app-navbar *ngIf="!hideNavbar"></app-navbar>



    <router-outlet></router-outlet>
  `
})
export class AppComponent implements OnInit {

  role: string | null = null;
  hideNavbar = false;

  private platformId = inject(PLATFORM_ID);

  constructor(
    private router: Router,
    private http: HttpClient   // ✅ ADDED
  ) {}

  ngOnInit() {

    if (isPlatformBrowser(this.platformId)) {

      // ✅ Check authentication from backend session
      this.http.get<any>(
        'http://localhost:5000/api/checkAuth',
        { withCredentials: true }
      ).subscribe({

        next: (data) => {

          if (data.loggedIn) {

            this.role = data.role;

            localStorage.setItem('role', data.role);

          } else {

            this.role = null;

            localStorage.removeItem('role');

          }

        },

        error: () => {

          this.role = null;

          localStorage.removeItem('role');

        }

      });


      // ✅ Your existing navbar hide logic (UNCHANGED)
      this.router.events
        .pipe(filter(event => event instanceof NavigationEnd))
        .subscribe((event: any) => {

          this.hideNavbar =
            event.urlAfterRedirects.includes('/login') ||
            event.urlAfterRedirects.includes('/register');

        });

    }

  }


  // ✅ Your existing logout handler (UNCHANGED)
  handleLogout() {

    if (isPlatformBrowser(this.platformId)) {

      localStorage.clear();

    }

    this.role = null;

    this.router.navigate(['/login']);

  }

}
