import {
  Component,
  OnInit
} from '@angular/core';

import {
  CommonModule
} from '@angular/common';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-my-booking',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './my-booking.html',
  styleUrls: ['./my-booking.css']
})
export class MyBookingComponent implements OnInit {

  bookings: any[] = [];

  loading = true;

  errorMessage = "";

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

    this.http.get<any[]>(
      "http://localhost:5000/api/bookings",
      { withCredentials: true }   // ⭐ MUST
    ).subscribe({

      next: (data) => {

        console.log("Bookings received:", data);

        this.bookings = data;

        this.loading = false;

      },

      error: (err) => {

        console.log("Error:", err);

        this.errorMessage = "Failed to load bookings";

        this.loading = false;

      }

    });

  }

}