import { Component, OnInit } from '@angular/core';
import { ApiAdminService } from '../services/api-admin.service';
import { Movie } from 'src/app/models/movie.model';
import { PageEvent } from '@angular/material/paginator';

@Component({
  selector: 'app-movies',
  templateUrl: './movies.component.html',
  styleUrls: ['./movies.component.css']
})
export class MoviesComponent implements OnInit {
  displayedColumns: string[] = ['id', 'title', 'release_date', 'vote_average'];
  dataSource: Movie[] = [];
  totalResults = 0;
  isLoading = false;
  currentPage = 0;
  searchTerm = '';

  constructor(private moviesService: ApiAdminService) {}

  ngOnInit() {
    this.loadMovies(1);
  }

  loadMovies(page: number) {
    this.isLoading = true;

    const obs = this.searchTerm.trim() 
      ? this.moviesService.searchMovies(this.searchTerm, page)
      : this.moviesService.getPopularMovies(page);

    obs.subscribe({
      next: (res) => {
        this.dataSource = res.results;
        this.totalResults = res.total_results;
        this.currentPage = page - 1;
        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.dataSource = [];
        this.totalResults = 0;
        this.isLoading = false;
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.loadMovies(event.pageIndex + 1);
  }

  onSearchChange() {
    this.loadMovies(1);
  }
}
