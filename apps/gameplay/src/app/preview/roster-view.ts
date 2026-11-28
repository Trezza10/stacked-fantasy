import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { PlayerArt } from './art';
import { StadiumIcon } from './icon';
import { STARTERS, BENCH, CARDS, PreviewPlayer } from './preview-data';
import { PlayerSheet } from './player-sheet';
import { TargetSheet } from './target-sheet';
@Component({
  imports: [MatButtonModule, PlayerArt, StadiumIcon],
  template: `<div class="preview-page">
    <h1>Your roster</h1>
    <p class="page-subtitle">Every playmaker. Every possibility.</p>
    <div class="segments" aria-label="Roster selection">
      @for (tab of ['Starters', 'Bench']; track tab) {
        <button
          [class.selected]="section() === tab"
          [attr.aria-pressed]="section() === tab"
          (click)="section.set(tab)"
        >
          {{ tab }}
        </button>
      }
    </div>
    <section class="surface lineup-summary">
      <div>
        <span class="muted-label">PROJECTED LINEUP</span
        ><strong class="display-score">134.7 <small>PTS</small></strong>
      </div>
      <div>
        <app-icon name="cards" /><strong>3 Active Cards</strong><small>Sample attachments</small>
      </div>
    </section>
    <div class="roster-list">
      @for (player of section() === 'Starters' ? starters : bench; track player.id) {
        <article class="roster-row" [class.highlighted]="player.id === 'barkley'">
          <span class="position-tag">{{ player.slot }}</span><app-player-art [crop]="player.crop" />
          <div class="roster-player">
            <h2>{{ player.name }}</h2>
            <p>{{ player.team }} · {{ player.position }}</p>
            @if (player.active.length) {
              <span class="effect-tag"
                ><app-icon name="cards" />{{ player.active.length }} Active
                {{ player.active.length === 1 ? 'Card' : 'Cards' }}</span
              >
            }
            <button class="small-action" (click)="openPlayer(player)">
              {{ player.active.length ? 'View Stack' : 'View Player' }} <app-icon name="chevron" />
            </button>
          </div>
          <div class="player-proj">
            <span>Proj.</span><strong>{{ player.projection }}</strong>
          </div>
        </article>
      }
    </div>
    <button mat-stroked-button class="wide-action" (click)="previewCard()">
      Preview applying a card
    </button>
    <p class="sample-note">Design preview · Lineup changes and cards are not submitted.</p>
  </div>`,
  styles: `
    .lineup-summary {
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      gap: 18px;
    }
    .lineup-summary > div + div {
      border-left: 1px solid var(--border);
      padding-left: 18px;
      display: grid;
      grid-template-columns: 28px 1fr;
      align-items: center;
      column-gap: 5px;
    }
    .lineup-summary small {
      font-size: 11px;
      grid-column: 2;
      color: var(--muted);
    }
    .display-score {
      display: block;
      font:
        italic 700 38px/1.2 'Barlow Condensed',
        sans-serif;
    }
    .display-score small {
      font-size: 18px;
      color: var(--text);
    }
    .roster-list {
      display: grid;
      gap: 9px;
      margin: 18px 0;
    }
    .roster-row {
      display: flex;
      gap: 9px;
      align-items: center;
      padding: 12px 10px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      box-shadow: 0 3px 8px #00000008;
    }
    .highlighted {
      background: linear-gradient(110deg, var(--accent-soft), var(--surface));
      border-color: var(--positive);
    }
    .roster-row > .position-tag {
      font-size: 13px;
      min-width: 30px;
      padding: 5px;
    }
    .roster-row app-player-art {
      width: 58px;
      flex-shrink: 0;
    }
    .roster-player {
      min-width: 0;
      flex: 1;
    }
    .roster-player h2 {
      font-size: 19px;
      line-height: 1.05;
      margin: 0 0 3px;
    }
    .roster-player p {
      font-size: 11px;
      margin: 0 0 5px;
    }
    .player-proj {
      text-align: right;
      align-self: flex-start;
    }
    .player-proj span {
      font-size: 10px;
      color: var(--muted);
    }
    .player-proj strong {
      display: block;
      font:
        italic 700 25px 'Barlow Condensed',
        sans-serif;
    }
    .small-action {
      margin-top: 5px;
      min-height: 30px;
      font-size: 11px;
    }
    .small-action app-icon {
      width: 13px;
      height: 13px;
    }
    .effect-tag {
      font-size: 10px;
      padding: 3px 6px;
    }
    .effect-tag app-icon {
      width: 12px;
      height: 12px;
    }
  `,
})
export class RosterView {
  readonly section = signal('Starters');
  readonly starters = STARTERS;
  readonly bench = BENCH;
  private readonly dialog = inject(MatDialog);
  private readonly sheet = inject(MatBottomSheet);
  openPlayer(player: PreviewPlayer) {
    this.dialog.open(PlayerSheet, {
      data: player,
      maxWidth: 'calc(100vw - 28px)',
      width: '420px',
      panelClass: 'stadium-dialog',
    });
  }
  previewCard() {
    this.sheet.open(TargetSheet, {
      data: CARDS[0],
      panelClass: 'stadium-sheet',
      ariaLabel: 'Choose a sample player',
    });
  }
}
