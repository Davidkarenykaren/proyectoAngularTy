
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CharactersComponent } from './admin/characters/characters.component';
import { MoviesComponent } from './admin/movies/movies.component';




const routes: Routes = [

  {path:'',component:CharactersComponent, title: 'Characters',pathMatch:'full'},
  {path: '', redirectTo: '',pathMatch: 'full',},

  {path:'characters',component:CharactersComponent, title: 'Characters'},
  {path:'movies',component:MoviesComponent, title: 'movies'}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
