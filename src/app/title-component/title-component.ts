import { Component } from '@angular/core';
import {UpperCasePipe} from '@angular/common';
import { FormsModule } from '@angular/forms';
import { customtitle } from './title-pipe';


@Component({
  selector: 'app-title-component',
  imports: [UpperCasePipe, FormsModule, customtitle],
  template: `
  <h4>mahendra</h4>

  <input [(ngModel)] = "text" > 
  <br>
  <p>{{text}} </p>

  `,
  styleUrl: './title-component.css',
})
export class TitleComponent {
text : string = ""; 

}
