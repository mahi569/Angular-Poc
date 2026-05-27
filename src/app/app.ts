import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { CoursesComponent } from './courses-component/courses-component';
// import { ListofAuthors } from './authors';
import { StarComponent } from '../app/star-component/star-component';
import { TitleComponent } from '../app/title-component/title-component'
import { likecomponent } from './like/like-component';
@Component({
  selector: 'app-root',
  imports: [StarComponent,TitleComponent, likecomponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [],

})
export class App {
  protected readonly title = signal('own');

  LikeObj = {
    heading : "likes heading",
    isLiked : false,
    noOfLikes: 9
  }
clicked(likes:number){
  console.log(likes)
}

}



