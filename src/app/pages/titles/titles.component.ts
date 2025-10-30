import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TitleService, Title } from '../../services/title.service';

@Component({
  selector: 'app-titles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './titles.component.html',
  styleUrl: './titles.component.css'
})
export class TitlesComponent implements OnInit {
  titles: Title[] = [];
  loading = true;
  error = '';

  constructor(private titleService: TitleService) { }

  ngOnInit(): void {
    this.loadTitles();
  }

  loadTitles(): void {
    this.titleService.getTitles().subscribe({
      next: (data) => {
        this.titles = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Errore nel caricamento dei film';
        this.loading = false;
        console.error(err);
      }
    });
  }
}