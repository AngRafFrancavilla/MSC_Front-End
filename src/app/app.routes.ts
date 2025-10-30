import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { TitlesComponent } from './pages/titles/titles.component';
import { RatingsComponent } from './pages/ratings/ratings.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'titles', component: TitlesComponent },
  { path: 'ratings', component: RatingsComponent },
  { path: '**', redirectTo: '' }
];