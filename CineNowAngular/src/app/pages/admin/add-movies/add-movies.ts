import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieService } from '../../../services/movie.service';
import { FileUploadFormComponent } from '../../../components/admin/file-upload-form/file-upload-form';

@Component({
  selector: 'app-add-movies',
  standalone: true,
  imports: [CommonModule, FormsModule,FileUploadFormComponent],
  templateUrl: './add-movies.html',
  styleUrls: ['./add-movies.css']
})
export class AddMovieComponent {

  movieData = {

    movieName: '',
    duration: '',
    genre: '',
    category: '',
    rated: '',
    releaseDate: '',
    cast: '',
    trailerLink: '',
    description: ''

  };

  selectedFile!: File;

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  onFileChange(event: any) {

    this.selectedFile = event.target.files[0];

  }

  addMovie() {

    const formData = new FormData();

    formData.append("movieName", this.movieData.movieName);
    formData.append("duration", this.movieData.duration);
    formData.append("genre", this.movieData.genre);
    formData.append("category", this.movieData.category);
    formData.append("rated", this.movieData.rated);
    formData.append("releaseDate", this.movieData.releaseDate);
    formData.append("cast", this.movieData.cast);
    formData.append("trailerLink", this.movieData.trailerLink);
    formData.append("description", this.movieData.description);

    if (this.selectedFile) {
      formData.append("poster", this.selectedFile);
    }

    this.movieService.addMovie(formData)
      .subscribe({

        next: () => {

          alert("✅ Movie added successfully");

          this.router.navigate(['/home-page']);

        },

        error: (err) => {

          console.error(err);

          alert("❌ Failed to add movie");

        }

      });

  }

}
