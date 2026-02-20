import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  API_URL = "http://localhost:5000";

  constructor(private http: HttpClient) {}

  // GET movies
  getMovies(): Observable<any[]> {
    return this.http.get<any[]>(`${this.API_URL}/movies`);
  }

  // GET single movie
  getMovieByName(name: string): Observable<any> {
    return this.http.get(`${this.API_URL}/api/movies?name=${name}`);
  }

  // ADD movie
  addMovie(formData: FormData): Observable<any> {
    return this.http.post(`${this.API_URL}/movies`, formData);
  }

  // UPDATE movie
  updateMovie(id: string, formData: FormData): Observable<any> {
    return this.http.put(`${this.API_URL}/movies/${id}`, formData);
  }

  // DELETE movie
  deleteMovie(id: string): Observable<any> {
    return this.http.delete(`${this.API_URL}/movies/${id}`);
  }

}
