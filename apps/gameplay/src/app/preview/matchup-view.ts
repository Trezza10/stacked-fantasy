import { Component, signal, inject, computed } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { PlayerArt } from './art';
import { StadiumIcon } from './icon';
import { STARTERS, RIVALS, PreviewPlayer } from './preview-data';
import { PlayerSheet } from './player-sheet';
@Component({
  imports: [PlayerArt, StadiumIcon],
  template: `<div class="preview-page">
    <h1>Game day</h1>
    <p class="page-subtitle">Week 08 matchup</p>
    <div class="match-status">
      <span class="live-dot"></span> LIVE LAYOUT <span>2:14 Q4 · Sample game</span>
    </div>
    <section class="versus-card">
      <div class="versus-team">
        <app-icon name="crown" />
        <h2>Gridiron Kings</h2>
        <strong>128.4</strong>
        <p>Proj. 134.7</p>
        <div class="score-track"><span style="width:87%"></span></div>
      </div>
      <span class="versus-label">vs.</span>
      <div class="versus-team">
        <app-icon name="shield" />
        <h2>Maplewood Rams</h2>
        <strong>119.6</strong>
        <p>Proj. 140.9</p>
        <div class="score-track"><span style="width:82%"></span></div>
      </div>
    </section>
    <section class="surface active-effects">
      <h2>Active Cards</h2>
      <span class="effect-tag"><app-icon name="bolt" /> Hot Hand</span
      ><span class="effect-tag"><app-icon name="shield" /> Shield</span
      ><span class="effect-tag"><app-icon name="chart" /> Workhorse</span>
    </section>
    <section class="surface">
      <div class="section-heading"><h2>Live Scoring</h2></div>
      <div class="segments compact" aria-label="Scoring filter">
        @for (tab of ['All', 'Mine', 'Theirs']; track tab) {
          <button
            [class.selected]="filter() === tab"
            [attr.aria-pressed]="filter() === tab"
            (click)="filter.set(tab)"
          >
            {{ tab }}
          </button>
        }
      </div>
      <p class="muted-label">
        {{
          filter() === 'All'
            ? 'Both lineups'
            : filter() === 'Theirs'
              ? 'Maplewood Rams'
              : 'Your starters'
        }}
        · Sample scoring
      </p>
      @for (
        player of showAll() ? scoringPlayers() : scoringPlayers().slice(0, 5);
        track player.id
      ) {
        <button class="score-player" (click)="openPlayer(player)">
          <app-player-art [crop]="player.crop" /><span class="player-name"
            ><strong>{{ player.name }}</strong
            ><small
              >{{ player.position }} · {{ player.team }} ·
              {{ isRival(player) ? 'Rival sample' : 'Your sample lineup' }}</small
            >
            @if (player.active.length) {
              <span class="effect-tag">{{ player.active[0] }}</span>
            }</span
          ><span class="score-value"
            ><strong>{{ player.points }}</strong
            ><small>Proj. {{ player.projection }}</small></span
          >
        </button>
      }
      <button class="text-action centered" (click)="showAll.set(!showAll())">
        {{ showAll() ? 'Show less' : 'Show full lineup' }}
      </button>
    </section>
    <p class="sample-note">Design preview · This scoreboard is not a live game feed.</p>
  </div>`,
  styles: `
    .match-status {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      margin: 16px auto 18px;
      font-size: 11px;
      font-weight: 700;
      color: var(--positive);
    }
    .match-status > span:last-child {
      font-weight: 400;
      border-left: 1px solid var(--border);
      padding-left: 8px;
      color: var(--muted);
    }
    .live-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--positive);
    }
    .versus-card {
      display: flex;
      align-items: center;
      justify-content: space-evenly;
      gap: 12px;
      padding: 24px 12px;
      background: linear-gradient(130deg, #31513c, #112e24);
      color: #faf5e7;
      border: 1px solid #6d8a64;
      border-radius: 17px;
      margin-bottom: 18px;
    }
    .versus-team {
      flex: 1;
      text-align: center;
      min-width: 0;
    }
    .versus-team > app-icon {
      color: #c9dc91;
      width: 25px;
      height: 25px;
      margin-bottom: 4px;
    }
    .versus-team h2 {
      font-size: 20px;
      margin: 0;
    }
    .versus-team > strong {
      font:
        italic 700 47px/1.2 'Barlow Condensed',
        sans-serif;
    }
    .versus-team p {
      font-size: 12px;
      color: #d8e1cf;
      margin-bottom: 12px;
    }
    .versus-label {
      font-style: italic;
      color: #bdcabc;
      font-size: 14px;
    }
    .score-track {
      height: 4px;
      background: #53705a;
      border-radius: 4px;
      width: 75%;
      margin: auto;
      overflow: hidden;
    }
    .score-track span {
      height: 100%;
      display: block;
      background: #c9dc91;
    }
    .active-effects {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 8px;
    }
    .active-effects h2 {
      font-size: 18px;
      flex-basis: 100%;
      margin-bottom: 4px;
    }
    .score-player {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      padding: 15px 0;
      border: 0;
      border-bottom: 1px solid var(--border);
      background: none;
      color: var(--text);
      text-align: left;
      cursor: pointer;
    }
    .score-player app-player-art {
      width: 42px;
      flex-shrink: 0;
    }
    .score-player .effect-tag {
      font-size: 10px;
      margin-top: 4px;
    }
    .score-value {
      text-align: right;
    }
    .score-value strong {
      font-size: 23px;
      display: block;
    }
    .score-value small {
      font-size: 10px;
      color: var(--muted);
    }
    .compact {
      margin-bottom: 15px;
    }
  `,
})
export class MatchupView {
  readonly filter = signal('All');
  readonly showAll = signal(false);
  readonly players = STARTERS;
  readonly scoringPlayers = computed(() =>
    this.filter() === 'Theirs'
      ? RIVALS
      : this.filter() === 'Mine'
        ? STARTERS
        : [...STARTERS, ...RIVALS].sort((a, b) => Number(b.points) - Number(a.points)),
  );
  private readonly dialog = inject(MatDialog);
  isRival(player: PreviewPlayer): boolean {
    return RIVALS.includes(player);
  }
  openPlayer(player: PreviewPlayer) {
    this.dialog.open(PlayerSheet, {
      data: player,
      width: '420px',
      maxWidth: 'calc(100vw - 28px)',
      panelClass: 'stadium-dialog',
    });
  }
}
