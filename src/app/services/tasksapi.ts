import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Tasksapi {
  
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  getList(): Observable<string[]> {
    return this.http.get<string[]>(this.baseUrl + '/tasks');
  }

  getTime(): Observable<string> {
    return this.http.get(this.baseUrl + '/time', { responseType: 'text' });
  }
}
