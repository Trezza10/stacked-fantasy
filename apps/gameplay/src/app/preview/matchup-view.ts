import { Component, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { RouterLink } from '@angular/router';
import { STARTERS, RIVALS, BENCH, PreviewPlayer } from './preview-data';
import { PlayerSheet } from './player-sheet';
@Component({
  imports: [RouterLink],
  template: `<div class="preview-page matchup-page">
    <h1>Game day</h1>
    <section class="match-summary" aria-label="Sample matchup score">
      <div class="score-team">
        <span class="team-mark" aria-hidden="true">GK</span><strong>Gridiron Kings</strong
        ><small>5–2</small><b>128.4</b><small>134.7 proj.</small>
      </div>
      <span class="versus">vs</span>
      <div class="score-team">
        <span class="team-mark rival" aria-hidden="true">MR</span><strong>Maplewood Rams</strong
        ><small>4–3</small><b>119.6</b><small>140.9 proj.</small>
      </div>
    </section>
    <div class="lineup-heading">
      <span>Starting lineup</span><a routerLink="/cards">5 active cards</a>
    </div>
    <div class="match-columns"><span>Pts / proj.</span><span>Pts / proj.</span></div>
    <section class="paired-lineups" aria-label="Paired starting lineups">
      @for (pair of pairs; track pair.key) {
        <div class="match-pair">
          <button
            class="match-player mine"
            (click)="openPlayer(pair.mine)"
            [attr.aria-label]="'View ' + pair.mine.name + ', Gridiron Kings'"
          >
            <span class="match-name"
              ><strong>{{ shortName(pair.mine) }}</strong
              ><small
                >{{ pair.mine.team }}
                @if (pair.mine.active.length) {
                  <span class="card-count">
                    · {{ pair.mine.active.length }}
                    {{ pair.mine.active.length === 1 ? 'card' : 'cards' }}</span
                  >
                }
              </small></span
            >
            <span class="match-points"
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
            >
            <span class="match-name"
              ><strong>{{ shortName(pair.theirs) }}</strong
              ><small>{{ pair.theirs.team }}</small></span
            >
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
  styleUrl: './matchup-view.scss',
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
