import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ListofAuthors } from '../authors';


@Component({
  selector: 'app-courses-component',
  imports: [CommonModule],
  templateUrl: './courses-component.html',
  styleUrl: './courses-component.css',
  // providers : [ListofAuthors]

  
})
export class CoursesComponent {
 noOfAuthors;
 totalAuthors;

  constructor(Authors:ListofAuthors){
   
   this.totalAuthors = Authors.getAuthors();
   this.noOfAuthors = this.totalAuthors.length;

  }
// courses = ["Author 1","Author 2","Author 3","Author 5","Author 6"];


name = "mahendra reddy";

}


// './courses-component.html'