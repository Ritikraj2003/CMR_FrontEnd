import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';



@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'CMR_Angular';
 
  currentUserRole = '';

  constructor(
   
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to user changes
    
  }

  
}
