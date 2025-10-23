
import { Component,OnInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
 
  islogged = false
  rolUser:string = ""
  redir:string=""


  constructor( private renderer2: Renderer2) { }
  ngOnInit(): void {
  
  

    
  }
}
