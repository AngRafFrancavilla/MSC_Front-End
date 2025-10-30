import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

export interface Title {
  id: number;
  name: string;
  description?: string;
  genre?: string;
  releaseDate?: string;
}

@Injectable({
  providedIn: 'root'
})
export class TitleService {
  private apiUrl = 'http://localhost:8080/api/titles/list';

  constructor(private http: HttpClient) { }

  getTitles(): Observable<Title[]> {
    return this.http.get<any>(this.apiUrl)
      .pipe(
        map(response => response.content) 
      );
  }
}
