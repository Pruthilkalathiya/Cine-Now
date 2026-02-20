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
  ActivatedRoute,
  Router
} from '@angular/router';

import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})
export class MovieDetailComponent implements OnInit {

  movie: any = null;

  role: string | null = null;

  isAdmin: boolean = false;

  private platformId = inject(PLATFORM_ID);

  API_URL = "http://localhost:5000";

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {

  if (!isPlatformBrowser(this.platformId)) return;

  this.role = localStorage.getItem('role');

  const movieName = this.route.snapshot.paramMap.get('name');

  if (!movieName) {

    console.error("No movie name in URL");
    return;

  }

  console.log("Loading movie:", movieName);

  this.http.get<any>(
    `${this.API_URL}/api/movies?name=${encodeURIComponent(movieName)}`
  )
  .subscribe({

    next: (data) => {

      console.log("Movie received:", data);

      this.movie = data;

    },

    error: (err) => {

      console.error("Movie load failed:", err);

      this.movie = null;

    }

  });

}


  // ✅ Poster full URL
  getPosterUrl(): string {

    if (!this.movie?.poster) return '';

    return `${this.API_URL}/upload/${this.movie.poster}`;

  }

  // ✅ Cast array
  get castArray(): string[] {

    if (!this.movie?.cast) return [];

    return this.movie.cast.split(',');

  }

  // ✅ Book movie
  bookNow() {

    if (!isPlatformBrowser(this.platformId)) return;

    localStorage.setItem(
      "selectedMovie",
      this.movie.movieName
    );

    this.router.navigate(['/seats']);

  }

}
