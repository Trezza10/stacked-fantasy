import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { PlayerDirectoryApi, DirectoryScreen } from '../api/player-directory-api';
import { PlayerArt } from '../preview/art';
import { PlayerSheet } from '../preview/player-sheet';
import { HubPlayer, LEAGUE_POOL, PlayerPreviewState } from './player-preview-state';
import { AcquisitionSheet } from './acquisition-sheet';

@Component({
  imports: [MatButtonModule, PlayerArt],
  template: `<div class="preview-page players-page">
    <h1>Players</h1>
    <input
      class="player-search"
      type="search"
      aria-label="Search players or teams"
      placeholder="Search players or teams"
      [value]="query()"
      (input)="search($event)"
    />
    <div class="player-tabs" aria-label="Player list filter">
      @for (tab of tabs(); track tab) {
        <button
          [class.selected]="isSelectedTab(tab)"
          [attr.aria-pressed]="isSelectedTab(tab)"
          (click)="chooseTab(tab)"
        >
          {{ tab }}
          @if (tab === 'Drafts' && state.drafts().length) {
            · {{ state.drafts().length }}
          }
        </button>
      }
    </div>
    @if (selected() !== 'Drafts') {
      <div class="player-tools">
        @if (source() === 'league' && selected() !== 'Watchlist') {
          <select
            aria-label="Player availability"
            [value]="selected()"
            (change)="filterAvailability($event)"
          >
            @for (filter of ['Available', 'All', 'Free agents', 'Waivers']; track filter) {
              <option [selected]="selected() === filter">{{ filter }}</option>
            }
          </select>
        }
        <select
          aria-label="Filter by position"
          [value]="position()"
          (change)="filterPosition($event)"
        >
          @for (pos of ['All positions', 'QB', 'RB', 'WR', 'TE', 'K', 'D/ST']; track pos) {
            <option>{{ pos }}</option>
          }</select
        ><select aria-label="Sort players" [value]="sort()" (change)="changeSort($event)">
          @if (source() === 'league') {
            <option>Projection</option>
          }
          <option>Name</option>
        </select>
      </div>
      <div class="list-caption">
        <span>{{ players().length }} players</span>
        @if (source() === 'league') {
          <span>Proj.</span>
        }
      </div>
    }
    @if (source() === 'directory' && selected() !== 'Drafts' && loading()) {
      <p role="status">Loading players…</p>
    } @else if (source() === 'directory' && selected() !== 'Drafts' && error()) {
      <section class="surface" role="alert">
        <h2>Players unavailable</h2>
        <p>Please try again.</p>
        <button mat-stroked-button (click)="loadDirectory()">Retry</button>
      </section>
    } @else if (selected() === 'Drafts') {
      <p class="context-note">Preview drafts · This session only · Not submitted</p>
      <section class="player-list" aria-label="Acquisition drafts">
        @for (draft of state.drafts(); track draft.id; let i = $index) {
          <article class="draft-row">
            <div>
              <strong>{{ draft.action }} {{ draft.name }}</strong
              ><small>
                @if (draft.drop) {
                  Drop {{ draft.drop }} ·
                }
                @if (draft.bid !== null) {
                  Bid {{ draft.bid }} ·
                }
                Draft</small
              >
            </div>
            <button
              class="small-control"
              [disabled]="i === 0"
              (click)="state.moveDraft(draft.id, -1)"
              [attr.aria-label]="'Move ' + draft.name + ' draft up'"
            >
              ↑</button
            ><button
              class="small-control"
              [disabled]="i === state.drafts().length - 1"
              (click)="state.moveDraft(draft.id, 1)"
              [attr.aria-label]="'Move ' + draft.name + ' draft down'"
            >
              ↓</button
            ><button
              class="small-control"
              (click)="state.removeDraft(draft.id)"
              [attr.aria-label]="'Cancel ' + draft.name + ' draft'"
            >
              ×
            </button>
          </article>
        } @empty {
          <p class="empty-list">No preview drafts yet.</p>
        }
      </section>
    } @else {
      @if (source() === 'directory') {
        <p class="context-note">
          {{
            directory()?.selection?.universe?.sourceKind === 'synthetic-fixture'
              ? 'Fictional football fixture'
              : 'Published player directory'
          }}
          · Ownership unavailable
        </p>
      }
      @if (selected() === 'Watchlist') {
        <p class="context-note">Saved on this device</p>
      }
      <section class="player-list" aria-label="Players list">
        @for (player of players(); track player.watchKey) {
          <article class="pool-player">
            <button
              class="player-detail"
              (click)="openPlayer(player)"
              [attr.aria-label]="'View ' + player.name"
            >
              @if (player.crop) {
                <app-player-art [crop]="player.crop" />
              }
              <span
                ><strong>{{ player.name }}</strong
                ><small
                  >{{ player.position }} · {{ player.team }}
                  @if (source() === 'league') {
                    · {{ player.availability }}
                  }
                </small></span
              >
            </button>
            @if (source() === 'league') {
              <strong class="projection" [attr.aria-label]="'Projected ' + player.projection">{{
                player.projection
              }}</strong>
            }
            <button
              class="watch-button"
              [class.watched]="state.isWatched(player.watchKey)"
              [attr.aria-pressed]="state.isWatched(player.watchKey)"
              [attr.aria-label]="'Watch ' + player.name"
              (click)="state.toggleWatch(player.watchKey)"
            >
              {{ state.isWatched(player.watchKey) ? '★' : '☆' }}
            </button>
            @if (player.availability === 'Free agent' || player.availability === 'Waivers') {
              <button
                class="acquire-button"
                (click)="acquire(player)"
                [attr.aria-label]="
                  (player.availability === 'Waivers' ? 'Claim ' : 'Add ') + player.name
                "
              >
                {{ player.availability === 'Waivers' ? 'Claim' : 'Add' }}
              </button>
            } @else if (source() === 'league') {
              <span class="action-spacer" aria-hidden="true"></span>
            }
          </article>
        } @empty {
          <p class="empty-list">No players match this filter.</p>
        }
      </section>
    }
    @if (message()) {
      <p class="context-note" role="status">{{ message() }}</p>
    }
  </div>`,
  styles: `
    .player-search {
      width: 100%;
      height: 44px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface);
      color: var(--text);
      padding: 10px 12px;
      font:
        14px Inter,
        sans-serif;
    }
    .player-tabs {
      display: flex;
      gap: 24px;
      margin: 8px 0;
      border-bottom: 1px solid var(--border);
    }
    .player-tabs button {
      flex-shrink: 0;
      min-height: 44px;
      background: none;
      border: 0;
      border-bottom: 2px solid transparent;
      color: var(--muted);
      padding: 6px 0;
      font:
        600 12px Inter,
        sans-serif;
      cursor: pointer;
    }
    .player-tabs button.selected {
      color: var(--positive);
      border-bottom-color: var(--positive);
    }
    .player-tools {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-bottom: 8px;
    }
    .player-tools select {
      flex: 1;
      min-width: 0;
      min-height: 44px;
      border: 1px solid var(--border);
      border-radius: 7px;
      color: var(--text);
      background: var(--surface);
      padding: 4px;
      font:
        12px Inter,
        sans-serif;
    }
    .player-list {
      background: var(--surface);
      border-top: 1px solid var(--border);
    }
    .pool-player {
      display: flex;
      gap: 4px;
      align-items: center;
      min-height: 66px;
      padding: 6px 0;
      border-bottom: 1px solid var(--border);
    }
    .pool-player:last-child {
      border-bottom: 0;
    }
    .player-detail {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 7px;
      min-height: 50px;
      border: 0;
      padding: 0;
      background: none;
      color: var(--text);
      text-align: left;
      cursor: pointer;
    }
    .player-detail app-player-art {
      width: 30px;
      flex-shrink: 0;
    }
    .player-detail > span {
      min-width: 0;
    }
    .player-detail strong {
      display: block;
      font:
        600 14px/1.2 Inter,
        sans-serif;
    }
    .player-detail small {
      display: block;
      color: var(--muted);
      font-size: 11px;
      margin-top: 3px;
    }
    .projection {
      font-size: 15px;
      flex: 0 0 40px;
      text-align: right;
    }
    .watch-button {
      min-width: 44px;
      min-height: 44px;
      border: 0;
      background: none;
      color: var(--muted);
      font-size: 23px;
      cursor: pointer;
    }
    .watch-button.watched {
      color: var(--positive);
    }
    .acquire-button {
      min-width: 44px;
      min-height: 44px;
      border: 0;
      color: var(--positive);
      background: none;
      font-weight: 600;
      font-size: 12px;
      cursor: pointer;
    }
    .context-note {
      color: var(--muted);
      font-size: 11px;
      margin: 8px 0;
      line-height: 1.5;
    }
    .empty-list {
      padding: 16px;
      margin: 0;
      font-size: 13px;
    }
    .draft-row {
      display: flex;
      align-items: center;
      gap: 2px;
      padding: 12px 8px;
      border-bottom: 1px solid var(--border);
    }
    .draft-row > div {
      flex: 1;
      min-width: 0;
    }
    .draft-row strong {
      display: block;
      font-size: 14px;
    }
    .draft-row small {
      color: var(--muted);
      font-size: 12px;
    }
    .small-control {
      min-width: 44px;
      min-height: 44px;
      background: none;
      border: 0;
      color: var(--positive);
      cursor: pointer;
      font-size: 20px;
    }
    .small-control:disabled {
      color: var(--muted);
      opacity: 0.5;
    }
    .list-caption {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 40px 44px 44px;
      gap: 4px;
      color: var(--muted);
      font-size: 11px;
      min-height: 26px;
      align-items: center;
    }
    .list-caption > span:nth-child(2) {
      text-align: right;
    }
    .action-spacer {
      flex: 0 0 44px;
    }
  `,
})
export class PlayersHub {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(PlayerDirectoryApi);
  private readonly dialog = inject(MatDialog);
  readonly state = inject(PlayerPreviewState);
  readonly source = signal(
    this.route.snapshot.queryParamMap.get('source') === 'directory' ? 'directory' : 'league',
  );
  readonly selected = signal(this.initialTab());
  readonly query = signal('');
  readonly position = signal('All positions');
  readonly sort = signal('Projection');
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly directory = signal<DirectoryScreen | null>(null);
  readonly message = signal('');
  private request?: AbortController;
  readonly tabs = computed(() =>
    this.source() === 'league' ? ['Available', 'Watchlist', 'Drafts'] : ['All', 'Watchlist'],
  );
  readonly catalog = computed<HubPlayer[]>(() =>
    this.source() === 'league'
      ? LEAGUE_POOL
      : (this.directory()?.selection?.players || []).map((p) => ({
          id: p.id,
          name: p.name,
          team: p.team,
          position: p.position,
          slot: p.position,
          projection: '—',
          points: '—',
          crop: '',
          active: [],
          availability: 'Unknown',
          source: 'directory',
          watchKey: `directory:${this.directory()?.selection?.universe.id}:${p.id}`,
        })),
  );
  readonly players = computed(() =>
    this.catalog()
      .filter(
        (p) =>
          (this.position() === 'All positions' || p.position === this.position()) &&
          `${p.name} ${p.team} ${p.position}`.toLowerCase().includes(this.query().toLowerCase()) &&
          (this.selected() === 'All' ||
            (this.selected() === 'Available' && p.availability !== 'Rostered') ||
            (this.selected() === 'Free agents' && p.availability === 'Free agent') ||
            (this.selected() === 'Waivers' && p.availability === 'Waivers') ||
            (this.selected() === 'Watchlist' && this.state.isWatched(p.watchKey))),
      )
      .sort((a, b) =>
        this.source() === 'league' && this.sort() === 'Projection'
          ? Number(b.projection) - Number(a.projection)
          : a.name.localeCompare(b.name),
      ),
  );
  constructor() {
    inject(DestroyRef).onDestroy(() => this.request?.abort());
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((params) => {
      const source = params.get('source') === 'directory' ? 'directory' : 'league';
      const changed = this.source() !== source;
      this.source.set(source);
      this.selected.set(this.initialTab());
      if (changed) {
        this.query.set('');
        this.position.set('All positions');
        this.sort.set(source === 'directory' ? 'Name' : 'Projection');
        this.message.set('');
      }
      if (source === 'directory' && !this.directory() && !this.loading()) void this.loadDirectory();
    });
  }
  private initialTab(): string {
    const tab = this.route.snapshot.queryParamMap.get('tab');
    if (this.route.snapshot.queryParamMap.get('source') === 'directory')
      return tab === 'Watchlist' ? 'Watchlist' : 'All';
    return tab &&
      ['Available', 'All', 'Free agents', 'Waivers', 'Watchlist', 'Drafts'].includes(tab)
      ? tab
      : 'Available';
  }
  isSelectedTab(tab: string): boolean {
    return tab === 'Available'
      ? !['Watchlist', 'Drafts'].includes(this.selected())
      : this.selected() === tab;
  }
  chooseTab(tab: string) {
    this.selected.set(tab);
    this.message.set('');
    void this.router.navigate([], {
      queryParams: { source: this.source(), tab },
      replaceUrl: true,
    });
  }
  async loadDirectory() {
    this.request?.abort();
    const request = new AbortController();
    this.request = request;
    this.loading.set(true);
    this.error.set(false);
    try {
      const data = await this.api.get(undefined, undefined, request.signal);
      if (!request.signal.aborted) {
        this.directory.set(data);
        this.loading.set(false);
      }
    } catch {
      if (!request.signal.aborted) {
        this.error.set(true);
        this.loading.set(false);
      }
    }
  }
  search(event: Event) {
    this.query.set((event.target as HTMLInputElement).value);
  }
  filterAvailability(event: Event) {
    this.chooseTab((event.target as HTMLSelectElement).value);
  }
  filterPosition(event: Event) {
    this.position.set((event.target as HTMLSelectElement).value);
  }
  changeSort(event: Event) {
    this.sort.set((event.target as HTMLSelectElement).value);
  }
  openPlayer(player: HubPlayer) {
    this.dialog.open(PlayerSheet, {
      data: player,
      width: '440px',
      maxWidth: 'calc(100vw - 24px)',
      panelClass: 'stadium-dialog',
    });
  }
  acquire(player: HubPlayer) {
    this.dialog
      .open(AcquisitionSheet, {
        data: player,
        width: '420px',
        maxWidth: 'calc(100vw - 24px)',
        panelClass: 'stadium-dialog',
      })
      .afterClosed()
      .subscribe((saved) => {
        if (saved) this.message.set('Preview draft saved for this session. Nothing was submitted.');
      });
  }
}
