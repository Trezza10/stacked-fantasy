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
      <span class="team-identity"
        ><span class="team-mark" aria-hidden="true">GK</span
        ><span><strong>Gridiron Kings</strong><small>5–2</small></span></span
      >
      <span class="summary-score"><strong>134.7</strong><small>Projected</small></span>
    </div>
    <div class="roster-toolbar">
      <div class="list-tabs" aria-label="Roster selection">
        @for (tab of ['Starters', 'Bench']; track tab) {
          <button
            [class.selected]="section() === tab"
            [attr.aria-pressed]="section() === tab"
            (click)="section.set(tab)"
          >
            {{ tab }}
            <span aria-hidden="true">{{
              tab === 'Starters' ? starters.length : bench.length
            }}</span>
          </button>
        }
      </div>
      <a class="add-players" routerLink="/players"><app-icon name="players" />Add players</a>
    </div>
    <div class="column-labels">
      <span>Player</span><span class="cards-label">Cards</span><span>Proj.</span>
    </div>
    <section class="roster-list" aria-label="Team players">
      @for (player of section() === 'Starters' ? starters : bench; track player.id) {
        <article class="roster-row">
          <span class="slot-label">{{ player.slot }}</span>
          <button
            class="player-link"
            (click)="openPlayer(player)"
            [attr.aria-label]="'View ' + player.name"
          >
            <app-player-art [crop]="player.crop" /><span
              ><strong>{{ player.name }}</strong
              ><small>{{ player.position }} · {{ player.team }}</small></span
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
          } @else {
            <span aria-hidden="true"></span>
          }
          <strong class="row-score">{{ player.projection }}</strong>
        </article>
      }
    </section>
    <a class="cards-footer" routerLink="/cards"
      ><app-icon name="cards" />Manage cards<app-icon name="chevron"
    /></a>
  </div>`,
  styleUrl: './roster-view.scss',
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
