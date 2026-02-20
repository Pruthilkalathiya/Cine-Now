import {
  Component,
  AfterViewInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-update-movie',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './update-movie.html',
  styleUrls: ['./update-movie.css']
})
export class UpdateMovieComponent implements AfterViewInit {

  movies: any[] = [];
  selectedMovieId = '';
  loading = true;

  API_URL = "http://localhost:5000";

  formData: any = {
    movieName: '',
    duration: '',
    genre: '',
    category: '',
    rated: '',
    releaseDate: '',
    cast: '',
    trailerLink: '',
    description: '',
    poster: null
  };

  constructor(
    private http: HttpClient,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  // ✅ IMPORTANT FIX
  ngAfterViewInit(): void {

    this.fetchMovies();

  }

  fetchMovies(): void {

    this.loading = true;

    this.http.get<any[]>(`${this.API_URL}/movies`)
      .subscribe({

        next: (data) => {

          this.movies = data || [];

          this.loading = false;

          // ✅ Force Angular to update UI immediately
          this.cdr.detectChanges();

          console.log("Movies loaded:", this.movies);

        },

        error: (err) => {

          console.error(err);

          this.loading = false;

          this.cdr.detectChanges();

        }

      });

  }

  onSelectChange(): void {

    const movie = this.movies.find(
      m => m._id === this.selectedMovieId
    );

    if (!movie) return;

    this.formData = {

      movieName: movie.movieName,
      duration: movie.duration,
      genre: movie.genre,
      category: movie.category,
      rated: movie.rated,
      releaseDate: movie.releaseDate,
      cast: movie.cast,
      trailerLink: movie.trailerLink,
      description: movie.description,
      poster: null

    };

  }

  onFileChange(event: any): void {

    if (event.target.files.length > 0) {

      this.formData.poster = event.target.files[0];

    }

  }

  updateMovie(): void {

    if (!this.selectedMovieId) {

      alert("Select movie first");
      return;

    }

    const form = new FormData();

    Object.keys(this.formData).forEach(key => {

      if (this.formData[key]) {

        form.append(key, this.formData[key]);

      }

    });

    this.http.put(
      `${this.API_URL}/movies/${this.selectedMovieId}`,
      form
    ).subscribe({

      next: () => {

        alert("Movie updated");

        this.router.navigate(['/home-page']);

      },

      error: () => {

        alert("Update failed");

      }

    });

  }

  deleteMovie(): void {

    if (!this.selectedMovieId) {

      alert("Select movie first");
      return;

    }

    if (!confirm("Delete movie?")) return;

    this.http.delete(
      `${this.API_URL}/movies/${this.selectedMovieId}`
    ).subscribe({

      next: () => {

        alert("Movie deleted");

        this.router.navigate(['/home-page']);

      },

      error: () => {

        alert("Delete failed");

      }

    });

  }

}
