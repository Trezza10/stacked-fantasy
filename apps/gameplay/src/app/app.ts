import { StadiumIcon } from './preview/icon';
import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, StadiumIcon],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly dark = signal(document.documentElement.dataset['theme'] === 'dark');
  readonly tabs = [
    { path: '/league', label: 'League', icon: 'league' },
    { path: '/roster', label: 'Team', icon: 'roster' },
    { path: '/matchup', label: 'Matchup', icon: 'matchup' },
    { path: '/players', label: 'Players', icon: 'players' },
    { path: '/cards', label: 'Cards', icon: 'cards' },
  ];
  toggleTheme() {
    this.dark.update((value) => !value);
    const theme = this.dark() ? 'dark' : 'light';
    document.documentElement.dataset['theme'] = theme;
    try {
      localStorage.setItem('stacked-theme', theme);
    } catch {
      /* Private storage may be unavailable. */
    }
  }
}
