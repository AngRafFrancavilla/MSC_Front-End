import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RatingService, Rating } from '../../services/rating.service';
import { TitleService, Title } from '../../services/title.service';
import { HttpClient } from '@angular/common/http';

//  interfaccia forte e tipizzata correttamente
interface RatingView extends Rating {
  titleName?: string;
  reviews?: string[];
}

@Component({
  selector: 'app-ratings',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './ratings.component.html',
  styleUrls: ['./ratings.component.css']
})
export class RatingsComponent implements OnInit {

  ratings: RatingView[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private ratingService: RatingService,
    private titleService: TitleService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.loadRatings();
  }

  loadRatings(): void {
    this.ratingService.getRatings().subscribe({
      next: (ratingsData) => {

        this.titleService.getTitles().subscribe({
          next: (titlesData) => {

            //  mappa ID → Title
            const titleMap = new Map<number, Title>();
            titlesData.forEach((t: Title) => titleMap.set(Number(t.id), t));

            // collega titolo + prepara array per commenti
            this.ratings = ratingsData.map(r => {
              const idNum = Number(r.titleId);
              return {
                ...r,
                titleName: titleMap.get(idNum)?.name || 'Titolo sconosciuto',
                reviews: []
              };
            });

            // carica commenti per ciascun film
            this.ratings.forEach(r => {
              this.http
                .get<any[]>(`http://localhost:8080/api/reviews/public/title/${r.titleId}`)
                .subscribe({
                  next: (reviews) => {
                    r.reviews = reviews.map(rv => rv.content);
                  }
                });
            });

            this.loading = false;
          },

          error: () => {
            this.error = 'Errore nel caricamento dei titoli';
            this.loading = false;
          }
        });

      },

      error: () => {
        this.error = 'Errore nel caricamento delle valutazioni';
        this.loading = false;
      }
    });
  }
}
