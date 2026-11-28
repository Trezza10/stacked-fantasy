import { Routes } from '@angular/router';
export const routes: Routes = [
  { path: 'developer', loadComponent: () => import('./developer').then((m) => m.Developer) },
  { path: '', pathMatch: 'full', redirectTo: 'league' },
  { path: 'league', loadComponent: () => import('./home').then((m) => m.Home) },
  {
    path: 'roster',
    loadComponent: () => import('./feature-placeholder').then((m) => m.FeaturePlaceholder),
    data: {
      title: 'Your roster',
      symbol: '▦',
      heading: 'Room for your playmakers.',
      description:
        'League membership and roster management are planned for the playable matchup milestone.',
    },
  },
  {
    path: 'matchup',
    loadComponent: () => import('./feature-placeholder').then((m) => m.FeaturePlaceholder),
    data: {
      title: 'Game day',
      symbol: '⇄',
      heading: 'Every play will count.',
      description: 'Shared scoring and live matchups will connect to the football replay engine.',
    },
  },
  {
    path: 'cards',
    loadComponent: () => import('./feature-placeholder').then((m) => m.FeaturePlaceholder),
    data: {
      title: 'Your cards',
      symbol: '▱',
      heading: 'Find your edge.',
      description: 'Boosts, defenses and positive player upgrades will live in your card shelf.',
    },
  },
  { path: '**', redirectTo: 'league' },
];
