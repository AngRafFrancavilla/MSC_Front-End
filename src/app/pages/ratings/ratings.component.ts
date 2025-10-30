import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RatingService, Rating } from '../../services/rating.service';
import { TitleService, Title } from '../../services/title.service';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-ratings',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './ratings.component.html',
  styleUrls: ['./ratings.component.css']
})
export class RatingsComponent implements OnInit {
  ratings: (Rating & { titleName?: string; reviews?: string[] })[] = [];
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
        console.log('📊 Ratings ricevuti:', ratingsData);
        
        this.titleService.getTitles().subscribe({
          next: (titlesData) => {
            console.log('🎬 Titles ricevuti:', titlesData);
            
            const titleMap = new Map<number, Title>();
            titlesData.forEach((t: Title) => {
              console.log(`Mapping: ID=${t.id}, Name=${t.name}`);
              titleMap.set(t.id, t);
            });

            console.log('🗺️ TitleMap completa:', titleMap);

            this.ratings = ratingsData.map(r => {
              //converti titleId da stringa a numero
              const titleIdNum = Number(r.titleId);
              const matchedTitle = titleMap.get(titleIdNum);
              console.log(`Cerco titleId=${r.titleId} (convertito in ${titleIdNum}), trovato:`, matchedTitle);
              
              return {
                ...r,
                titleName: matchedTitle?.name || 'Titolo sconosciuto',
                reviews: []
              };
            });

            console.log('✅ Ratings finali:', this.ratings);

            // carica commenti per ciascun titolo
            this.ratings.forEach(r => {
              this.http.get<any[]>(`http://localhost:8080/api/reviews/public/title/${r.titleId}`)
                .subscribe({
                  next: (reviews: any[]) => {
                    r.reviews = reviews.map((rv: any) => rv.content);
                  },
                  error: (err: any) => {
                    console.error(`Errore caricamento recensioni per titolo ${r.titleId}`, err);
                  }
                });
            });

            this.loading = false;
          },
          error: (err: any) => {
            console.error('Errore nel caricamento dei titoli:', err);
            this.error = 'Errore nel caricamento dei titoli';
            this.loading = false;
          }
        });
      },
      error: (err: any) => {
        console.error('Errore nel caricamento delle valutazioni:', err);
        this.error = 'Errore nel caricamento delle valutazioni';
        this.loading = false;
      }
    });
  }
}