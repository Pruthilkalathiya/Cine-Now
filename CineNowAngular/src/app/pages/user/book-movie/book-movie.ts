import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DatePickerComponent } from '../../../components/shared/date-picker/date-picker';
import { MovieShowsComponent } from '../../../components/shared/movie-shows/movie-shows';

@Component({
  selector: 'app-book-movie',
  standalone: true,
  imports: [
    CommonModule,
    DatePickerComponent,
    MovieShowsComponent
  ],
  templateUrl: './book-movie.html',
  styleUrls: ['./book-movie.css']
})
export class BookMovieComponent {

  selectedDate: string;

  constructor() {

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    this.selectedDate = tomorrow.toISOString().split('T')[0];

  }

  onDateChange(date: string) {

    this.selectedDate = date;

  }

}