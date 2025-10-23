import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MaterialModule } from './material/material.module';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { ErrorComponent } from './layout/error/error.component';
import { AsideComponent } from './admin/aside/aside.component';
import { CharactersComponent } from './admin/characters/characters.component';
import { MoviesComponent } from './admin/movies/movies.component';


@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    ErrorComponent,
    
    AsideComponent,
   
    
    CharactersComponent,
    MoviesComponent


  ],
  imports: [
    BrowserModule,
    MaterialModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    FormsModule,
    BrowserAnimationsModule,


  ],
  providers: [
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
