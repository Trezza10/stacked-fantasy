import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { DirectoryScreen, PlayerDirectoryApi } from '../api/player-directory-api';

@Component({
  imports: [RouterLink, MatButtonModule],
  template: `<div class="preview-page directory-page">
    <h1>Player Directory</h1>
    <a class="back-link" routerLink="/league">‹ League</a>
    <label class="search-label" for="football-universe">Football universe</label>
    <select
      id="football-universe"
      class="preview-input"
      [value]="selectedUniverse()"
      (change)="changeUniverse($event)"
    >
      @for (universe of screen()?.universes || []; track universe.id) {
        <option [value]="universe.id">{{ universe.name }}</option>
      }
    </select>
    <label class="search-label" for="roster-date">Team/position on date</label>
    <input
      id="roster-date"
      class="preview-input"
      type="date"
      [value]="selectedDate()"
      (change)="changeDate($event)"
    />
    <label class="search-label" for="player-search">Search players or teams</label>
    <input
      id="player-search"
      class="preview-input"
      type="search"
      [value]="query()"
      (input)="search($event)"
    />
    @if (state() === 'loading') {
      <p role="status">Loading players…</p>
    } @else if (state() === 'error') {
      <section class="surface" role="alert">
        <h2>Players unavailable</h2>
        <p>The directory could not be loaded. Please try again.</p>
        <button mat-stroked-button (click)="load()">Retry</button>
      </section>
    } @else {
      @if (screen()?.selection?.universe?.sourceKind === 'synthetic-fixture') {
        <p class="fixture-note">Development fixture · Fictional football players</p>
      }
      <section class="surface" aria-label="Football players" aria-live="polite">
        @for (player of players(); track player.id) {
          <article class="directory-player">
            <span class="position-tag">{{ player.position }}</span>
            <span class="player-name"
              ><strong>{{ player.name }}</strong
              ><small>{{ player.team }} · {{ player.position }}</small></span
            >
          </article>
        } @empty {
          <p>
            {{
              screen()?.selection
                ? 'No players match this date or search.'
                : 'No football universes have been published yet.'
            }}
          </p>
        }
      </section>
    }
  </div>`,
  styles: `
    .back-link {
      display: inline-block;
      color: var(--positive);
      text-decoration: none;
      padding: 8px 0;
    }
    .directory-player {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 0;
      border-bottom: 1px solid var(--border);
    }
    .directory-player:last-child {
      border-bottom: 0;
    }
    .fixture-note {
      font-size: 12px;
    }
    .surface p {
      margin-bottom: 0;
    }
  `,
})
export class DirectoryView {
  readonly screen = signal<DirectoryScreen | null>(null);
  readonly state = signal<'loading' | 'ready' | 'error'>('loading');
  readonly query = signal('');
  readonly selectedUniverse = signal('');
  readonly selectedDate = signal('');
  readonly players = computed(() =>
    (this.screen()?.selection?.players || []).filter((p) =>
      `${p.name} ${p.team} ${p.position}`.toLowerCase().includes(this.query().toLowerCase()),
    ),
  );
  private readonly api = inject(PlayerDirectoryApi);
  private request?: AbortController;
  constructor() {
    inject(DestroyRef).onDestroy(() => this.request?.abort());
    void this.load();
  }
  async load() {
    this.request?.abort();
    const request = new AbortController();
    this.request = request;
    this.state.set('loading');
    try {
      const screen = await this.api.get(
        this.selectedUniverse() || undefined,
        this.selectedDate() || undefined,
        request.signal,
      );
      if (request.signal.aborted) return;
      this.screen.set(screen);
      this.selectedUniverse.set(screen.selection?.universe.id || '');
      this.selectedDate.set(screen.selection?.asOf || '');
      this.state.set('ready');
    } catch {
      if (!request.signal.aborted) this.state.set('error');
    }
  }
  changeUniverse(event: Event) {
    this.selectedUniverse.set((event.target as HTMLSelectElement).value);
    void this.load();
  }
  changeDate(event: Event) {
    const date = (event.target as HTMLInputElement).value;
    if (date) {
      this.selectedDate.set(date);
      void this.load();
    }
  }
  search(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
}
