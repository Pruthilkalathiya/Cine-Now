import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-shows',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-shows.html',
  styleUrls: ['./movie-shows.css']
})
export class MovieShowsComponent {

  @Input() date!: string;

  // Example dummy data
  shows = [
    { movie: 'Avengers', time: '10:00 AM' },
    { movie: 'Inception', time: '1:00 PM' },
    { movie: 'Interstellar', time: '6:00 PM' }
  ];
}
