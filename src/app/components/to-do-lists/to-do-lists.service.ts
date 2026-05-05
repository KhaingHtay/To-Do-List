import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Post } from "./to-do-lists.model";

@Injectable({
    providedIn: 'root',
})

export class ToDoListsService {
    constructor(private http: HttpClient) {}

    createAndStorePost(title: string, summary: string) {
    const postData: Post = { title: title, summary: summary };
    this.http
      .post<{
        name: string;
      }>(
        'https://http-request-179d1-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json',
        postData,
      )
      .subscribe((responseData) => {
        console.log(responseData);
      });
  }
}