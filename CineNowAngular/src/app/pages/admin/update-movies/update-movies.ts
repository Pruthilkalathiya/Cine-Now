import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UpdateMovieComponent } from '../../../components/admin/update-movie/update-movie';

@Component({
  selector: 'app-update-movies',
  standalone: true,
  imports: [CommonModule, UpdateMovieComponent],
  templateUrl: './update-movies.html',
  styleUrls: ['./update-movies.css']
})
export class UpdateMoviesComponent { }

