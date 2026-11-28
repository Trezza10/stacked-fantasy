import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'league' },
  { path: 'developer', loadComponent: () => import('./developer').then((m) => m.Developer) },
  {
    path: 'league',
    loadComponent: () => import('./preview/home-view').then((m) => m.LeagueHomeView),
  },
  {
    path: 'roster',
    loadComponent: () => import('./preview/roster-view').then((m) => m.RosterView),
  },
  {
    path: 'matchup',
    loadComponent: () => import('./preview/matchup-view').then((m) => m.MatchupView),
  },
  { path: 'cards', loadComponent: () => import('./preview/cards-view').then((m) => m.CardsView) },
  {
    path: 'players',
    loadComponent: () => import('./players/players-hub').then((m) => m.PlayersHub),
  },
  {
    path: 'developer/players',
    loadComponent: () => import('./players/directory-view').then((m) => m.DirectoryView),
  },
  {
    path: 'waivers',
    redirectTo: () =>
      inject(Router).createUrlTree(['/players'], { queryParams: { tab: 'Waivers' } }),
    pathMatch: 'full',
  },
  ...[
    { path: 'standings', title: 'Standings' },
    { path: 'trades', title: 'Trade Center' },
    { path: 'activity', title: 'League Activity' },
    { path: 'profile', title: 'Profile' },
  ].map((route) => ({
    path: route.path,
    loadComponent: () => import('./preview/extra-views').then((m) => m.ExtraViews),
    data: { kind: route.path, title: route.title },
  })),
  { path: '**', redirectTo: 'league' },
];
