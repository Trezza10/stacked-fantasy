import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { PlayerArt } from './art';
import { CARDS, PreviewPlayer } from './preview-data';
import { PreviewCardFace } from './card';
@Component({
  imports: [MatDialogModule, MatButtonModule, PlayerArt, PreviewCardFace],
  template: `<h2 mat-dialog-title>{{ player.name }}</h2>
    <mat-dialog-content tabindex="0" aria-label="Player stack details"
      ><div class="player-fan">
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
      <p class="sample-note">
        Design preview only. Player information, points and attachments are sample data.
      </p></mat-dialog-content
    ><mat-dialog-actions align="end"
      ><button mat-flat-button mat-dialog-close>Back to roster</button></mat-dialog-actions
    >`,
  styles: `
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
  readonly player = inject<PreviewPlayer>(MAT_DIALOG_DATA);
  readonly attachments = CARDS.filter((card) => this.player.active.includes(card.name)).slice(0, 2);
}
