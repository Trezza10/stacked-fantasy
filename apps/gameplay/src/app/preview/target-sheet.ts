import { Component, inject, signal } from '@angular/core';
import {
  MAT_BOTTOM_SHEET_DATA,
  MatBottomSheetModule,
  MatBottomSheetRef,
} from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { CARDS, STARTERS, RIVALS, PreviewCard } from './preview-data';
import { PlayerArt } from './art';
@Component({
  imports: [MatBottomSheetModule, MatButtonModule, PlayerArt],
  template: `<div class="sheet-handle"></div>
    <h2>Choose a player</h2>
    <p>{{ card.name }} · Week 08 preview</p>
    <div class="target-list">
      @for (player of players; track player.id) {
        <button
          class="target-row"
          [class.chosen]="selected() === player.id"
          [attr.aria-pressed]="selected() === player.id"
          (click)="selected.set(player.id)"
        >
          <span class="choice-dot" aria-hidden="true">{{
            selected() === player.id ? '✓' : ''
          }}</span><app-player-art [crop]="player.crop" /><span class="target-name"
            ><strong>{{ player.name }}</strong
            ><small>{{ player.position }} · {{ player.team }}</small></span
          ><strong>{{ player.projection }}</strong>
        </button>
      }
    </div>
    <p class="sample-note">Sample targets only. This previews the layout; no card is consumed.</p>
    <button mat-flat-button class="wide-action" [disabled]="!selected()" (click)="confirm()">
      Preview on player
    </button>`,
  styles: `
    h2 {
      font-size: 26px;
      margin: 6px 0;
    }
    .target-row {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      background: transparent;
      color: var(--text);
      border: 1px solid transparent;
      border-bottom-color: var(--border);
      padding: 12px 6px;
      text-align: left;
      border-radius: 10px;
      cursor: pointer;
    }
    .chosen {
      background: var(--accent-soft);
      border-color: var(--positive);
    }
    app-player-art {
      width: 44px;
      flex-shrink: 0;
    }
    .target-name {
      flex: 1;
      min-width: 0;
    }
    .target-name strong {
      font-size: 14px;
    }
    .target-name small {
      display: block;
      color: var(--muted);
      font-size: 12px;
    }
    .choice-dot {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
      border: 1px solid var(--muted);
      border-radius: 50%;
      display: grid;
      place-items: center;
    }
    .chosen .choice-dot {
      background: var(--positive);
      color: var(--surface);
    }
    .wide-action {
      width: 100%;
    }
    .sheet-handle {
      width: 38px;
      height: 4px;
      background: var(--border);
      border-radius: 4px;
      margin: 0 auto 22px;
    }
    .sample-note {
      font-size: 12px;
      margin: 16px 0;
    }
    .target-list {
      max-height: 48dvh;
      overflow: auto;
    }
  `,
})
export class TargetSheet {
  readonly card = inject<PreviewCard>(MAT_BOTTOM_SHEET_DATA) || CARDS[0];
  private readonly ref = inject(MatBottomSheetRef<TargetSheet>);
  readonly selected = signal('');
  readonly players = (this.card.category === 'Sabotage' ? RIVALS : STARTERS).slice(0, 7);
  confirm() {
    const player = this.players.find((p) => p.id === this.selected());
    if (player) this.ref.dismiss({ player: player.name, card: this.card.name });
  }
}
