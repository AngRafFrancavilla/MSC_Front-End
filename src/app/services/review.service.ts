import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Review {
  id: number;
  titleId: number;
  rating: number;
  content: string;
  approved: boolean;
  verified: boolean;
  user?: { username: string };
}

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private apiUrl = 'http://localhost:8080/api/reviews/public'; 

  constructor(private http: HttpClient) {}

  getReviewsByTitle(titleId: number): Observable<Review[]> {
    return this.http.get<Review[]>(`${this.apiUrl}/title/${titleId}`);
  }
}
