import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { STARTERS, BENCH } from '../preview/preview-data';
import { HubPlayer, PlayerPreviewState } from './player-preview-state';
@Component({
  imports: [FormsModule, MatDialogModule, MatButtonModule],
  template: `<h2 mat-dialog-title>{{ action }} {{ player.name }}</h2>
    <mat-dialog-content
      ><p>{{ player.position }} · {{ player.team }}</p>
      <p class="preview-warning">Preview draft only · Nothing will be submitted.</p>
      <label class="search-label" for="drop-player">Player to drop (optional)</label
      ><select id="drop-player" class="preview-input" [(ngModel)]="drop">
        <option value="">No drop selected</option>
        @for (p of roster; track p.id) {
          <option [value]="p.name">{{ p.name }}</option>
        }
      </select>
      @if (action === 'Claim') {
        <label class="search-label" for="claim-bid">Bid</label
        ><input
          id="claim-bid"
          class="preview-input"
          type="number"
          min="0"
          step="1"
          [(ngModel)]="bid"
        />
      }
      <p>
        Review: {{ action }} {{ player.name }}
        @if (drop) {
          · Drop {{ drop }}
        }
        @if (action === 'Claim') {
          · Bid {{ bid }}
        }
      </p> </mat-dialog-content
    ><mat-dialog-actions align="end"
      ><button mat-button mat-dialog-close>Cancel</button
      ><button mat-flat-button (click)="save()" [disabled]="!validBid()">
        Save preview draft
      </button></mat-dialog-actions
    >`,
  styles: `
    .preview-warning {
      background: var(--accent-soft);
      color: var(--text);
      padding: 10px;
      border-radius: 8px;
      font-size: 13px;
    }
  `,
})
export class AcquisitionSheet {
  readonly player = inject<HubPlayer>(MAT_DIALOG_DATA);
  readonly action = this.player.availability === 'Waivers' ? 'Claim' : 'Add';
  readonly roster = [...STARTERS, ...BENCH];
  drop = '';
  bid = 0;
  private readonly state = inject(PlayerPreviewState);
  private readonly ref = inject(MatDialogRef<AcquisitionSheet>);
  validBid(): boolean {
    return (
      this.action !== 'Claim' ||
      (typeof this.bid === 'number' && Number.isFinite(this.bid) && this.bid >= 0)
    );
  }
  save() {
    if (!this.validBid()) return;
    this.state.saveDraft({
      playerId: this.player.id,
      name: this.player.name,
      action: this.action,
      drop: this.drop,
      bid: this.action === 'Claim' ? this.bid : null,
    });
    this.ref.close(true);
  }
}
