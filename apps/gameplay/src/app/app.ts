import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly dark = signal(document.documentElement.dataset['theme'] === 'dark');
  readonly tabs = [
    { path: '/league', label: 'League', symbol: '◈' },
    { path: '/roster', label: 'Roster', symbol: '▦' },
    { path: '/matchup', label: 'Matchup', symbol: '⇄' },
    { path: '/cards', label: 'Cards', symbol: '▱' },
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
