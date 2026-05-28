import { Component , Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
 
@Component({
  selector: 'app-like',
  imports: [CommonModule],
  templateUrl: './like.html',
  styleUrls:['./like.css'],
  standalone:true,
  
})
export class likecomponent{
  @Input("liky") 
  Likes!:number ;

  @Input("isliky") 
  isLiked!:boolean ;

  likeclass :string = "unliked";

  @Output()
  outty = new EventEmitter();

onclick(){
  this.isLiked = !this.isLiked
  this.Likes += (this.isLiked)?+1:-1;
  if (this.isLiked){
    this.likeclass = "liked"
    this.outty.emit(this.Likes); 

  }
  else{
    this.likeclass = "unliked"
    this.outty.emit(this.Likes); 
  }
  // console.log(this.Likes);
  // console.log(this.isLiked);
}
}
