import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Shared {
  commentsApiUrls:string = 'https://jsonplaceholder.typicode.com/comments';
  http = inject(HttpClient);

  getCommentList(){
    return this.http.get(this.commentsApiUrls)
  }


}
