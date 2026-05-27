import { Component } from '@angular/core';

@Component({
  selector: 'app-star-component',
  imports: [],
  // templateUrl: './star-component.html',
  template : `
  

<i class= "{{starProp}}"  (click) = "onclick($event)">{{ likes }}</i>

<input (change) = "oninput($event.target.value)" placeholder = "tyepe here">



  `,
  styleUrl: './star-component.css',
})
export class StarComponent {

 clicked : boolean = false;
 starProp : string = "bi bi-star";

 likes : number = 10; 

onclick($event:any){
  this.clicked=!this.clicked
  if (this.clicked){
    this.starProp= "bi bi-star-fill";
    console.log("liked");
    this.likes = this.likes+1;
    console.log($event);
  }
  else{
    this.starProp= "bi bi-star";
        console.log("unliked");
        this.likes = this.likes-1;
            console.log($event);
  }
}

oninput(name :string){
  console.log(name)

}
}

