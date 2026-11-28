import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { PlayerArt } from './art';
import { StadiumIcon } from './icon';
import { STARTERS, BENCH, PreviewPlayer } from './preview-data';
import { PlayerSheet } from './player-sheet';
@Component({
  imports: [RouterLink, PlayerArt, StadiumIcon],
  template: `<div class="preview-page team-page">
    <h1>Your roster</h1>
    <div class="team-summary">
      <span><strong>Gridiron Kings</strong><small>5–2 · Lineup preview</small></span
      ><span class="summary-score"><strong>134.7</strong><small>Projected</small></span>
    </div>
    <div class="segments" aria-label="Roster selection">
      @for (tab of ['Starters', 'Bench']; track tab) {
        <button
          [class.selected]="section() === tab"
          [attr.aria-pressed]="section() === tab"
          (click)="section.set(tab)"
        >
          {{ tab }}
          <span aria-hidden="true">{{ tab === 'Starters' ? starters.length : bench.length }}</span>
        </button>
      }
    </div>
    <div class="column-labels">
      <span>Player</span><a routerLink="/cards">5 cards <app-icon name="cards" /></a
      ><span>Proj.</span>
    </div>
    <section class="roster-list" aria-label="Team players">
      @for (player of section() === 'Starters' ? starters : bench; track player.id) {
        <article class="roster-row">
          <span class="position-tag">{{ player.slot }}</span>
          <button
            class="player-link"
            (click)="openPlayer(player)"
            [attr.aria-label]="'View ' + player.name"
          >
            <app-player-art [crop]="player.crop" /><span
              ><strong>{{ player.name }}</strong
              ><small>{{ player.team }} · {{ player.position }}</small></span
            >
          </button>
          @if (player.active.length) {
            <button
              class="stack-link"
              (click)="openPlayer(player, true)"
              [attr.aria-label]="'View ' + player.name + ' card stack'"
            >
              <app-icon name="cards" /><span>{{ player.active.length }}</span>
            </button>
          }
          <strong class="row-score">{{ player.projection }}</strong>
        </article>
      }
    </section>
    <div class="team-actions">
      <a routerLink="/players">Find players <app-icon name="players" /></a
      ><a routerLink="/cards">Manage cards <app-icon name="cards" /></a>
    </div>
  </div>`,
  styles: `
    .team-summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      min-height: 48px;
    }
    .team-summary strong {
      display: block;
      font-size: 16px;
    }
    .team-summary small {
      display: block;
      color: var(--muted);
      font-size: 12px;
    }
    .summary-score {
      text-align: right;
    }
    .summary-score strong {
      font:
        italic 700 28px/1 'Barlow Condensed',
        sans-serif;
    }
    .column-labels {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 30px;
      color: var(--muted);
      font-size: 12px;
    }
    .column-labels > span:first-child {
      flex: 1;
    }
    .column-labels a {
      display: flex;
      gap: 4px;
      align-items: center;
      color: var(--positive);
      text-decoration: none;
    }
    .column-labels app-icon {
      width: 14px;
      height: 14px;
    }
    .roster-list {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
    }
    .roster-row {
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 66px;
      padding: 6px 8px;
      border-bottom: 1px solid var(--border);
    }
    .roster-row:last-child {
      border-bottom: 0;
    }
    .position-tag {
      min-width: 28px;
      padding: 3px;
      font-size: 12px;
    }
    .player-link {
      flex: 1;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 50px;
      text-align: left;
      border: 0;
      padding: 0;
      background: transparent;
      color: var(--text);
      cursor: pointer;
    }
    .player-link app-player-art {
      width: 36px;
      flex-shrink: 0;
    }
    .player-link > span {
      min-width: 0;
    }
    .player-link strong {
      display: block;
      font:
        600 14px/1.2 Inter,
        sans-serif;
    }
    .player-link small {
      display: block;
      color: var(--muted);
      font-size: 12px;
      margin-top: 3px;
    }
    .stack-link {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2px;
      min-width: 44px;
      min-height: 44px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--positive);
      cursor: pointer;
    }
    .stack-link app-icon {
      width: 16px;
      height: 16px;
    }
    .stack-link span {
      font-size: 12px;
    }
    .row-score {
      min-width: 35px;
      text-align: right;
      font-size: 16px;
    }
    .team-actions {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      margin-top: 8px;
    }
    .team-actions a {
      display: flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      color: var(--positive);
      text-decoration: none;
      font-size: 13px;
    }
    .team-actions app-icon {
      width: 18px;
      height: 18px;
    }
  `,
})
export class RosterView {
  readonly section = signal('Starters');
  readonly starters = STARTERS;
  readonly bench = BENCH;
  private readonly dialog = inject(MatDialog);
  openPlayer(player: PreviewPlayer, cards = false) {
    this.dialog.open(PlayerSheet, {
      data: { ...player, detailTab: cards ? 'Cards' : 'Overview' },
      width: '440px',
      maxWidth: 'calc(100vw - 24px)',
      panelClass: 'stadium-dialog',
    });
  }
}
