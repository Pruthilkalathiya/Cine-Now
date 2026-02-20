import {
  Component,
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
  selector: 'app-seats',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './seats.html',
  styleUrls: ['./seats.css']
})
export class SeatsComponent {

  API_URL = "http://localhost:5000";

  private platformId = inject(PLATFORM_ID);

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  totalSeats = 16;

  selectedSeats: { id: string; price: number }[] = [];

  seatSections = [

    {
      name: 'ROYAL',
      price: 310,
      rows: [
        { row: 'A', booked: [1,2,3,4,10] },
        { row: 'B', booked: [] },
        { row: 'C', booked: [6,7,8] }
      ]
    },

    {
      name: 'CLUB',
      price: 250,
      rows: [
        { row: 'D', booked: [] },
        { row: 'E', booked: [1,2,3,9,15,16] },
        { row: 'F', booked: [4,5,6] }
      ]
    },

    {
      name: 'EXECUTIVE',
      price: 180,
      rows: [
        { row: 'G', booked: [12,13,14,15] },
        { row: 'H', booked: [] },
        { row: 'I', booked: [2,3] },
        { row: 'J', booked: [14,15] }
      ]
    }

  ];

  getSeatId(section: string, row: string, seat: number): string {

    return `${section}-${row}${seat}`;

  }

  isBooked(rowData: any, seat: number): boolean {

    return rowData.booked.includes(seat);

  }

  isSelected(section: string, row: string, seat: number): boolean {

    const id = this.getSeatId(section, row, seat);

    return this.selectedSeats.some(s => s.id === id);

  }

  toggleSeat(
    section: string,
    row: string,
    seat: number,
    price: number,
    rowData: any
  ) {

    if (this.isBooked(rowData, seat)) return;

    const id = this.getSeatId(section, row, seat);

    const existing =
      this.selectedSeats.find(s => s.id === id);

    if (existing) {

      this.selectedSeats =
        this.selectedSeats.filter(s => s.id !== id);

    } else {

      this.selectedSeats.push({
        id,
        price
      });

    }

  }

  get totalPrice(): number {

    return this.selectedSeats
      .reduce((sum, seat) => sum + seat.price, 0);

  }

  get selectedSeatNames(): string {

    return this.selectedSeats.length
      ? this.selectedSeats.map(s => s.id).join(', ')
      : 'None';

  }

handleBooking() {

  if (!isPlatformBrowser(this.platformId)) return;

  if (this.selectedSeats.length === 0) {
    alert("Please select seats");
    return;
  }

  const selectedShow =
    JSON.parse(localStorage.getItem("selectedShow") || "{}");

  const bookingData = {

    movieName:
      localStorage.getItem("selectedMovie") || "Movie",

    cinemaName:
      selectedShow.showName || "INOX Cinema",

    showTime:
      selectedShow.time || "",

    date:
      selectedShow.date || "",

    seats:
      this.selectedSeats.map(s => s.id),

    totalPrice:
      this.totalPrice

  };

this.http.post(
  "http://localhost:5000/bookings",
  bookingData,
  { withCredentials: true }
).subscribe({

    next: (res) => {

      console.log("Booking saved:", res);

      alert("Booking Successful");

      this.router.navigate(['/my-booking']);

    },

    error: (err) => {

      console.error("Booking error:", err);

      alert("Booking failed");

    }

  });

}

}
