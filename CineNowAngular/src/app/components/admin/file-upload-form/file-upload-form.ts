import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-file-upload-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ],
  templateUrl: './file-upload-form.html',
  styleUrls: ['./file-upload-form.css']
})
export class FileUploadFormComponent {

  API_URL = "http://localhost:5000";

  selectedFile!: File;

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

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  onFileChange(event: any) {

    if (event.target.files.length > 0) {

      this.selectedFile = event.target.files[0];

    }

  }

  onSubmit() {

    // VALIDATION
    if (!this.selectedFile) {

      alert("Please select poster image");

      return;

    }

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

    // IMPORTANT
    formData.append("poster", this.selectedFile);

    this.http.post(

      `${this.API_URL}/movies`,

      formData,

      {
        withCredentials: true
      }

    ).subscribe({

      next: () => {

        alert("✅ Movie added successfully");

        this.router.navigate(['/home-page']);

      },

      error: (err) => {

        console.error("ERROR:", err);

        alert("❌ Failed to add movie");

      }

    });

  }

}
