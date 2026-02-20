import {
  Component,
  OnInit,
  inject,
  PLATFORM_ID
} from '@angular/core';

import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

import { Router } from '@angular/router';

@Component({
  selector: 'app-my-booking',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './my-booking.html',
  styleUrls: ['./my-booking.css']
})
export class MyBookingComponent implements OnInit {

  API_URL = "http://localhost:5000";

  bookings: any[] = [];

  errorMessage = "";

  loading = true;

  private platformId = inject(PLATFORM_ID);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    this.loadBookings();

  }

  loadBookings() {

    this.http.get<any[]>(
      `${this.API_URL}/api/bookings`,
      { withCredentials: true }
    ).subscribe({

      next: (data) => {

        this.bookings = data;

        this.loading = false;

      },

      error: (err) => {

        console.error(err);

        this.loading = false;

        if (err.status === 401) {

          alert("Please login first");

          this.router.navigate(['/login']);

        } else {

          this.errorMessage = "Failed to load bookings";

        }

      }

    });

  }

}
