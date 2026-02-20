import {
  Component,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-movie-shows',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-shows.html',
  styleUrls: ['./movie-shows.css']
})
export class MovieShowsComponent implements OnChanges {

  @Input() date!: string;

  shows: any[] = [];

  constructor(private router: Router) {}

  // ALL DATA (previous JSON data)
  private allShows: any = {

    1: [
      {
        id: 1,
        name: "Rajhans Cinemas: Rajhans Precia, Surat",
        image: "assets/images/rajhans.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["7:00 PM", "9:30 PM", "3:30 PM"]
      },
      {
        id: 2,
        name: "Cinepolis: Galaxy Mall, Surat",
        image: "assets/images/cinepolis.png",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["5:00 PM", "8:00 PM"]
      },
      {
        id: 3,
        name: "PVR Cinemas: VR Surat",
        image: "assets/images/pvr.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["4:00 PM", "7:30 PM", "10:00 PM"]
      },
      {
        id: 4,
        name: "INOX: VR Surat",
        image: "assets/images/inox.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["6:00 PM", "9:00 PM"]
      },
      {
        id: 5,
        name: "Loop Cinemas Homeland City: Vesu",
        image: "assets/images/loop.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["3:30 PM", "6:30 PM", "9:30 PM"]
      },
      {
        id: 6,
        name: "Cinezza Multiplex: Maharaja Farm, Mota Varachha",
        image: "assets/images/cinezza.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["5:30 PM", "8:30 PM"]
      }
    ],

    2: [
      {
        id: 2,
        name: "Cinepolis: Galaxy Mall, Surat",
        image: "assets/images/cinepolis.png",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["7:00 PM", "10:00 PM"]
      },
      {
        id: 3,
        name: "PVR Cinemas: VR Surat",
        image: "assets/images/pvr.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["1:00 PM", "5:30 PM", "9:00 PM"]
      },
      {
        id: 5,
        name: "Loop Cinemas Homeland City: Vesu",
        image: "assets/images/loop.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["3:30 PM", "10:00 PM"]
      },
      {
        id: 6,
        name: "Cinezza Multiplex: Maharaja Farm, Mota Varachha",
        image: "assets/images/cinezza.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["2:30 PM", "5:30 PM", "7:00 PM"]
      }
    ],

    3: [
      {
        id: 3,
        name: "PVR Cinemas: VR Surat",
        image: "assets/images/pvr.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["5:00 PM", "6:30 PM", "9:00 PM"]
      },
      {
        id: 4,
        name: "INOX: VR Surat",
        image: "assets/images/inox.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["4:00 PM", "7:00 PM"]
      },
      {
        id: 6,
        name: "Cinezza Multiplex: Maharaja Farm, Mota Varachha",
        image: "assets/images/cinezza.avif",
        icons: [
          "assets/images/fnb.webp",
          "assets/images/m-ticket.webp"
        ],
        times: ["4:30 PM", "8:30 PM"]
      }
    ]

  };

  ngOnChanges(changes: SimpleChanges): void {

    if (this.date) {

      const dayIndex =
        (new Date(this.date).getDate() % 3) + 1;

      this.shows =
        this.allShows[dayIndex] || [];

    }

  }

  selectTime(show: any, time: string) {

    const selectedShow = {

      theatre: show.name,
      time: time,
      date: this.date,
      image: show.image

    };

    localStorage.setItem(
      'selectedShow',
      JSON.stringify(selectedShow)
    );

    this.router.navigate(['/seats']);

  }

}