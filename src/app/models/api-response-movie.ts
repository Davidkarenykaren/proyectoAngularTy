import { Movie } from './movie.model';

export interface ApiResponseMovie {
  page: number;
  results: Movie[];
  total_results: number;
  total_pages: number;
}
