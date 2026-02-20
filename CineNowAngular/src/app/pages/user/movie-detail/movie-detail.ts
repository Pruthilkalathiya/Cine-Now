import {
  Component,
  OnInit,
  inject,
  PLATFORM_ID,
  ChangeDetectorRef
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

  private platformId = inject(PLATFORM_ID);

  API_URL = "http://localhost:5000";

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef   // ✅ FIX
  ) {}

  ngOnInit(): void {

    if (!isPlatformBrowser(this.platformId)) return;

    this.role = localStorage.getItem('role');

    this.route.paramMap.subscribe(params => {

      const movieName = params.get('name');

      if (!movieName) return;

      console.log("Loading movie:", movieName);

      this.http.get<any>(
        `${this.API_URL}/api/movies?name=${encodeURIComponent(movieName)}`
      )
      .subscribe({

        next: (data) => {

          console.log("Movie received:", data);

          this.movie = data;

          // ✅ FORCE UI REFRESH
          this.cdr.detectChanges();

        },

        error: (err) => {

          console.error("Error:", err);

        }

      });

    });

  }

  get castArray(): string[] {

    if (!this.movie?.cast) return [];

    return this.movie.cast.split(',');

  }

  bookNow(): void {

    localStorage.setItem(
      "selectedMovie",
      this.movie.movieName
    );

    this.router.navigate(['/book-movie']);

  }

}