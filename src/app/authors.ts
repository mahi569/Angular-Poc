import { Injectable } from '@angular/core';

@Injectable(
  {
  providedIn: 'root',
}
)
export class ListofAuthors {
  private Authors: string[] = ["Author 1","Author 2","Author 3","Author 4","Author 5"];
  
  getAuthors(){
    return this.Authors;
 }
}
