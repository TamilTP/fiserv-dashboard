import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class PostHttpService {
    constructor(private httpClient: HttpClient) {}
    getPosts() {
       return this.httpClient.get('https://jsonplaceholder.typicode.com/posts/1')
    }
}