import { Component, OnInit } from '@angular/core';
import { ApiAdminService } from '../services/api-admin.service';
import { PageEvent } from '@angular/material/paginator';
import { Character } from 'src/app/models/character.model';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.css']
})
export class CharactersComponent implements OnInit {
  displayedColumns: string[] = ['id', 'name', 'status', 'species'];
  dataSource: Character[] = [];
  totalResults = 0;
  isLoading = false;
  currentPage = 0;
  searchTerm = '';


  constructor(private apiservice: ApiAdminService) {}

  ngOnInit(): void {
    this.loadCharacters(1);
  }

  loadCharacters(page: number) {
    this.isLoading = true;
    this.apiservice.getCharacters(page,this.searchTerm).subscribe({
      next: (res) => {
        this.dataSource = res.results;
        this.totalResults = res.info.count;
        this.isLoading = false;
        this.currentPage = page - 1;
      },
      error: (err) => {
        this.isLoading = false;
        this.dataSource = [];
        this.totalResults = 0;
        console.error(err);
      }
    });
  }

  onPageChange(event: PageEvent) {
    this.loadCharacters(event.pageIndex + 1);
  }

  onSearchChange() {
    // Cuando cambia el texto, resetear paginador a página 1 y cargar resultados nuevos
    this.loadCharacters(1);
    this.currentPage = 0;
  }




}
