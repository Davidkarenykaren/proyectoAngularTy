import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable,  } from 'rxjs';
import { environment } from 'src/environments/environment';
import { ApiResponse } from 'src/app/models/api-response.model';
import { ApiResponseMovie } from 'src/app/models/api-response-movie';


@Injectable({
  providedIn: 'root'
})
export class ApiAdminService {
  private baseUrl = 'https://rickandmortyapi.com/api/character';
  private apiKey = '7a6465fa72081517d3f3f21e3134d625'; // <- Pon tu API key aquí
  private baseUrlMovies = 'https://api.themoviedb.org/3';

  constructor(private http:HttpClient) { }


  getCharacters(page: number, name?: string): Observable<ApiResponse> {
    let url = `${this.baseUrl}?page=${page}`;
    if (name && name.trim() !== '') {
      url += `&name=${encodeURIComponent(name.trim())}`;
    }
    return this.http.get<ApiResponse>(url);
  }

  getPopularMovies(page: number): Observable<ApiResponseMovie> {
    return this.http.get<ApiResponseMovie>(`${this.baseUrlMovies}/movie/popular?api_key=${this.apiKey}&language=en-US&page=${page}`);
  }

  searchMovies(query: string, page: number): Observable<ApiResponseMovie> {
    return this.http.get<ApiResponseMovie>(`${this.baseUrlMovies}/search/movie?api_key=${this.apiKey}&language=en-US&query=${encodeURIComponent(query)}&page=${page}`);
  }


}
