import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { PlayerArt } from './art';
import { CARDS, PreviewPlayer } from './preview-data';
import { PreviewCardFace } from './card';
import { PlayerPreviewState, HubPlayer, LEAGUE_POOL } from '../players/player-preview-state';
import { AcquisitionSheet } from '../players/acquisition-sheet';
import { MatDialog } from '@angular/material/dialog';
@Component({
  imports: [MatDialogModule, MatButtonModule, PlayerArt, PreviewCardFace],
  template: `<h2 mat-dialog-title>{{ player.name }}</h2>
    <mat-dialog-content tabindex="0" aria-label="Player details">
      <p class="detail-meta">
        {{ player.team }} · {{ player.position }} ·
        {{ player.source === 'directory' ? 'Directory record' : 'League preview' }}
      </p>
      <div class="segments" aria-label="Player detail sections">
        @for (tab of ['Overview', 'Game log', 'News', 'Cards']; track tab) {
          <button
            [class.selected]="selected() === tab"
            [attr.aria-pressed]="selected() === tab"
            (click)="selected.set(tab)"
          >
            {{ tab }}
          </button>
        }
      </div>
      @switch (selected()) {
        @case ('Overview') {
          <div class="detail-overview">
            <app-player-art [crop]="player.crop" />
            <div>
              <span class="effect-tag">{{ player.availability || 'Roster preview' }}</span>
              @if (player.source === 'directory') {
                <p>Card attachments unavailable.</p>
              } @else {
                <p>{{ player.active.length }} attached cards</p>
              }
            </div>
          </div>
          <div class="detail-stats">
            <div>
              <small>Projection</small><strong>{{ player.projection }}</strong>
            </div>
            <div>
              <small>Points</small><strong>{{ player.points }}</strong>
            </div>
          </div>
          @if (player.watchKey) {
            <button
              mat-stroked-button
              class="detail-action"
              (click)="state.toggleWatch(player.watchKey)"
            >
              {{ state.isWatched(player.watchKey) ? 'Remove from watchlist' : 'Watch player' }}
            </button>
          }
          @if (
            player.source === 'preview' &&
            (player.availability === 'Free agent' || player.availability === 'Waivers')
          ) {
            <button mat-flat-button class="detail-action" (click)="acquire()">
              {{ player.availability === 'Waivers' ? 'Preview claim' : 'Preview add' }}
            </button>
          }
        }
        @case ('Game log') {
          <h3>Game log</h3>
          <p>Game-by-game statistics are not connected yet.</p>
        }
        @case ('News') {
          <h3>Player news</h3>
          <p>No news feed is connected yet.</p>
        }
        @case ('Cards') {
          @if (player.source === 'directory') {
            <p>Card attachments are not connected to Directory records.</p>
          } @else {
            <div class="player-fan">
              @for (card of attachments; track card.id) {
                <app-preview-card [card]="card" />
              }
              <div class="base-card">
                <app-player-art [crop]="player.crop" /><strong>{{ player.name }}</strong
                ><span>{{ player.position }} · {{ player.team }}</span>
              </div>
            </div>
            <p class="sheet-position">{{ player.team }} · {{ player.position }}</p>
            <div class="projection">
              <span>Sample projection</span><strong>{{ player.projection }}</strong>
            </div>
            <h3>Player stack</h3>
            @for (effect of player.active; track effect) {
              <div class="stack-effect">{{ effect }}<span>Sample attachment</span></div>
            } @empty {
              <p>No cards attached in this preview.</p>
            }
            <p class="sample-note">Card attachments and figures are illustrative.</p>
          }
        }
      }</mat-dialog-content
    ><mat-dialog-actions align="end"
      ><button mat-flat-button mat-dialog-close>Close player</button></mat-dialog-actions
    >`,
  styles: `
    .detail-meta {
      font-size: 12px;
      margin: 0 0 8px;
    }
    .detail-overview {
      display: flex;
      align-items: center;
      gap: 16px;
      margin: 16px 0;
    }
    .detail-overview app-player-art {
      width: 80px;
      flex-shrink: 0;
    }
    .detail-overview p {
      font-size: 13px;
      margin: 8px 0;
    }
    .detail-stats {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      padding: 14px 0;
      border-block: 1px solid var(--border);
      margin-bottom: 12px;
    }
    .detail-stats small {
      display: block;
      color: var(--muted);
      font-size: 12px;
    }
    .detail-stats strong {
      font:
        italic 700 30px 'Barlow Condensed',
        sans-serif;
    }
    .detail-action {
      width: 100%;
      margin-top: 8px;
    }
    app-player-art {
      width: 100%;
    }
    .player-fan {
      position: relative;
      display: grid;
      place-items: center;
      padding: 16px 0;
      isolation: isolate;
    }
    .player-fan app-preview-card {
      position: absolute;
      width: 44%;
      left: 0;
      transform: rotate(-12deg);
      z-index: -1;
    }
    .player-fan app-preview-card:nth-child(2) {
      left: auto;
      right: 0;
      transform: rotate(12deg);
    }
    .base-card {
      width: 66%;
      border: 5px solid #f7efdc;
      border-radius: 16px;
      overflow: hidden;
      background: #164d38;
      color: #fff9e9;
      text-align: center;
      box-shadow: 0 5px 12px #0003;
    }
    .base-card strong {
      display: block;
      font:
        italic 700 26px/1 'Barlow Condensed',
        sans-serif;
      padding: 10px 5px 4px;
    }
    .base-card > span {
      display: block;
      padding-bottom: 8px;
      font-size: 12px;
    }
    .projection {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 12px;
      margin-bottom: 16px;
    }
    .projection strong {
      font:
        italic 700 32px 'Barlow Condensed',
        sans-serif;
    }
    .sheet-position {
      text-align: center;
    }
    .stack-effect {
      padding: 12px;
      background: var(--accent-soft);
      border-radius: 10px;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .stack-effect span {
      display: block;
      color: var(--muted);
      font-size: 12px;
      font-weight: 400;
    }
  `,
})
export class PlayerSheet {
  private readonly input = inject<PreviewPlayer & Partial<HubPlayer> & { detailTab?: string }>(
    MAT_DIALOG_DATA,
  );
  readonly player = { ...LEAGUE_POOL.find((p) => p.id === this.input.id), ...this.input };
  readonly selected = signal(this.player.detailTab || 'Overview');
  readonly state = inject(PlayerPreviewState);
  private readonly dialog = inject(MatDialog);
  readonly attachments = CARDS.filter((card) => this.player.active.includes(card.name)).slice(0, 2);
  acquire() {
    this.dialog.open(AcquisitionSheet, {
      data: this.player,
      width: '420px',
      maxWidth: 'calc(100vw - 24px)',
      panelClass: 'stadium-dialog',
    });
  }
}
