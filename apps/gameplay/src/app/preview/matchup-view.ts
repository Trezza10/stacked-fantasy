import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { STARTERS, RIVALS, BENCH, PreviewPlayer } from './preview-data';
import { PlayerSheet } from './player-sheet';
import { PlayerArt } from './art';
@Component({
  imports: [PlayerArt, RouterLink],
  template: `<div class="preview-page">
    <h1>Game day</h1>
    <section class="match-summary" aria-label="Sample matchup score">
      <div><strong>Gridiron Kings</strong><b>128.4</b><small>Proj. 134.7</small></div>
      <span class="versus">vs.</span>
      <div><strong>Maplewood Rams</strong><b>119.6</b><small>Proj. 140.9</small></div>
    </section>
    <div class="lineup-heading">
      <span>Starters · Week 08</span><a routerLink="/cards">5 active cards</a>
    </div>
    <div class="match-columns"><span>Points / proj.</span><span>Points / proj.</span></div>
    <section class="paired-lineups" aria-label="Paired starting lineups">
      @for (pair of pairs; track pair.key) {
        <div class="match-pair">
          <button
            class="match-player mine"
            (click)="openPlayer(pair.mine)"
            [attr.aria-label]="'View ' + pair.mine.name + ', Gridiron Kings'"
          >
            <app-player-art [crop]="pair.mine.crop" /><span class="match-name"
              ><strong>{{ shortName(pair.mine) }}</strong
              ><small
                >{{ pair.mine.team }}
                @if (pair.mine.active.length) {
                  · {{ pair.mine.active.length }}
                  {{ pair.mine.active.length === 1 ? 'card' : 'cards' }}
                }
              </small></span
            ><span class="match-points"
              ><strong>{{ pair.mine.points }}</strong
              ><small>{{ pair.mine.projection }}</small></span
            >
          </button>
          <span class="slot">{{ pair.slot }}</span>
          <button
            class="match-player theirs"
            (click)="openPlayer(pair.theirs)"
            [attr.aria-label]="'View ' + pair.theirs.name + ', Maplewood Rams'"
          >
            <span class="match-points"
              ><strong>{{ pair.theirs.points }}</strong
              ><small>{{ pair.theirs.projection }}</small></span
            ><span class="match-name"
              ><strong>{{ shortName(pair.theirs) }}</strong
              ><small>{{ pair.theirs.team }}</small></span
            ><app-player-art [crop]="pair.theirs.crop" />
          </button>
        </div>
      }
    </section>
    <details class="bench">
      <summary>Your bench</summary>
      @for (player of bench; track player.id) {
        <button (click)="openPlayer(player)">
          <span>{{ player.name }}</span><strong>{{ player.points }}</strong>
        </button>
      }
    </details>
  </div>`,
  styles: `
    .match-summary {
      display: grid;
      grid-template-columns: 1fr 24px 1fr;
      align-items: center;
      gap: 6px;
      background: linear-gradient(125deg, #254e43, #112e24);
      color: #fff8e8;
      border-radius: 12px;
      padding: 12px;
    }
    .match-summary > div {
      text-align: center;
    }
    .match-summary strong {
      display: block;
      font-size: 13px;
    }
    .match-summary b {
      display: block;
      font:
        italic 700 36px/1.1 'Barlow Condensed',
        sans-serif;
      margin: 3px 0;
    }
    .match-summary small {
      font-size: 12px;
      color: #dce6ce;
    }
    .versus {
      font-size: 12px;
      text-align: center;
    }
    .lineup-heading {
      display: flex;
      justify-content: space-between;
      gap: 6px;
      align-items: center;
      min-height: 38px;
      font-size: 12px;
    }
    .lineup-heading a {
      color: var(--positive);
      text-decoration: none;
    }
    .match-columns {
      display: flex;
      justify-content: space-between;
      color: var(--muted);
      font-size: 11px;
      padding-bottom: 6px;
    }
    .paired-lineups {
      border: 1px solid var(--border);
      background: var(--surface);
      border-radius: 12px;
      overflow: hidden;
    }
    .match-pair {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr);
      align-items: center;
      gap: 3px;
      border-bottom: 1px solid var(--border);
      padding: 0 5px;
    }
    .match-pair:last-child {
      border-bottom: 0;
    }
    .slot {
      background: var(--accent-soft);
      border-radius: 5px;
      text-align: center;
      font-size: 10px;
      font-weight: 700;
      padding: 4px 0;
    }
    .match-player {
      border: 0;
      background: none;
      color: var(--text);
      min-width: 0;
      min-height: 68px;
      padding: 6px 0;
      display: grid;
      align-items: center;
      gap: 4px;
      cursor: pointer;
    }
    .mine {
      grid-template-columns: 24px minmax(0, 1fr) 34px;
      text-align: left;
    }
    .theirs {
      grid-template-columns: 34px minmax(0, 1fr) 24px;
      text-align: right;
    }
    app-player-art {
      width: 24px;
    }
    .match-name {
      min-width: 0;
    }
    .match-name strong {
      display: block;
      font-size: 12px;
      line-height: 1.3;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .match-player small {
      display: block;
      color: var(--muted);
      font-size: 11px;
      line-height: 1.4;
    }
    .match-points strong {
      display: block;
      font-size: 16px;
      font-variant-numeric: tabular-nums;
    }
    .mine .match-points {
      text-align: right;
    }
    .theirs .match-points {
      text-align: left;
    }
    .bench {
      margin-top: 8px;
    }
    summary {
      cursor: pointer;
      color: var(--positive);
      min-height: 44px;
      padding: 12px 0;
      font-size: 13px;
    }
    .bench button {
      display: flex;
      justify-content: space-between;
      width: 100%;
      border: 0;
      background: none;
      color: var(--text);
      min-height: 48px;
      font:
        14px Inter,
        sans-serif;
      cursor: pointer;
    }
    @media (max-width: 350px) {
      .mine {
        grid-template-columns: minmax(0, 1fr) 32px;
      }
      .theirs {
        grid-template-columns: 32px minmax(0, 1fr);
      }
      app-player-art {
        display: none;
      }
    }
  `,
})
export class MatchupView {
  readonly bench = BENCH;
  readonly pairs = ['QB', 'RB', 'RB', 'WR', 'WR', 'TE', 'FLEX', 'K', 'D/ST'].map(
    (slot, index, slots) => {
      const occurrence = slots.slice(0, index).filter((s) => s === slot).length;
      return {
        key: `${slot}-${occurrence}`,
        slot,
        mine: STARTERS.filter((p) => p.slot === slot)[occurrence],
        theirs: RIVALS.filter((p) => p.slot === slot)[occurrence],
      };
    },
  );
  private readonly dialog = inject(MatDialog);
  shortName(player: PreviewPlayer): string {
    const parts = player.name.split(' ');
    return parts.length > 1 ? `${parts[0][0]}. ${parts.slice(1).join(' ')}` : player.name;
  }
  openPlayer(player: PreviewPlayer) {
    this.dialog.open(PlayerSheet, {
      data: player,
      width: '440px',
      maxWidth: 'calc(100vw - 24px)',
      panelClass: 'stadium-dialog',
    });
  }
}
