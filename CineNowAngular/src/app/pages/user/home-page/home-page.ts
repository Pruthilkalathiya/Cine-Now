import {
  Component,
  AfterViewInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { CarouselComponent } from '../../../components/shared/carousel/carousel.component';
import { SliderComponent } from '../../../components/shared/slider/slider';

import { MovieService } from '../../../services/movie.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    CommonModule,
    CarouselComponent,
    SliderComponent
  ],
  templateUrl: './home-page.html',
  styleUrls: ['./home-page.css']
})
export class HomePageComponent implements AfterViewInit {

  movies: any[] = [];
  groupedMovies: { [category: string]: any[] } = {};
  categories: string[] = [];

  loading = true;

  constructor(
    private movieService: MovieService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngAfterViewInit(): void {
    this.loadMovies();
  }

  loadMovies(): void {

    this.movieService.getMovies().subscribe({

      next: (data) => {

        this.movies = data || [];

        // Group movies by category
        this.groupMoviesByCategory();

        this.loading = false;
        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error(err);
        this.loading = false;
        this.cdr.detectChanges();

      }

    });

  }

  groupMoviesByCategory(): void {

    this.groupedMovies = {};

    this.movies.forEach(movie => {

      const category = movie.category || 'Other';

      if (!this.groupedMovies[category]) {
        this.groupedMovies[category] = [];
      }

      this.groupedMovies[category].push(movie);

    });

    this.categories = Object.keys(this.groupedMovies);

  }

  openMovie(movieName: string): void {

    this.router.navigate(['/movie-detail', movieName]);

  }

}
