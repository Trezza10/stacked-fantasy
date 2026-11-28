import { Component, computed, inject, signal, ElementRef } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { PreviewCardFace } from './card';
import { StadiumIcon } from './icon';
import { CARDS, PreviewCard } from './preview-data';
import { TargetSheet } from './target-sheet';
@Component({
  imports: [MatButtonModule, PreviewCardFace, StadiumIcon],
  template: `<div class="preview-page cards-page">
    <h1>Your cards</h1>
    <p class="page-subtitle">A little strategy. A big moment.</p>
    <div class="segments" aria-label="Card availability">
      @for (tab of ['Available', 'Active', 'History']; track tab) {
        <button
          [class.selected]="availability() === tab"
          [attr.aria-pressed]="availability() === tab"
          (click)="changeAvailability(tab)"
        >
          {{ tab }}
        </button>
      }
    </div>
    <div class="category-filters" aria-label="Card categories">
      @for (category of categories; track category) {
        <button
          [class.selected]="filter() === category"
          [attr.aria-pressed]="filter() === category"
          (click)="changeFilter(category)"
        >
          {{ category }}
        </button>
      }
    </div>
    @if (filtered().length) {
      <div class="card-shelf" aria-label="Sample card shelf" (scroll)="onScroll($event)">
        @for (card of filtered(); track card.id) {
          <button
            class="shelf-card"
            [class.focused]="selected().id === card.id"
            [attr.aria-pressed]="selected().id === card.id"
            [attr.aria-label]="'Inspect ' + card.name"
            [attr.data-card]="card.id"
            (click)="select(card.id)"
          >
            <app-preview-card [card]="card" />
          </button>
        }
      </div>
      <div class="shelf-controls">
        <button (click)="step(-1)" aria-label="Previous card">‹</button
        ><span>{{ selectedPosition() + 1 }} of {{ filtered().length }}</span
        ><button (click)="step(1)" aria-label="Next card">›</button>
      </div>
      <div class="card-description">
        <span class="section-pill"
          ><app-icon [name]="selected().icon" />{{ selected().category }}</span
        >
        <h2>{{ selected().name }}</h2>
        <strong>{{ selected().effect }}</strong>
        <p>{{ selected().detail }}</p>
        <button mat-flat-button class="wide-action" (click)="openTargets(selected())">
          {{ availability() === 'Available' ? 'Play Card' : 'Inspect sample targets' }}
        </button>
        <p class="sample-note">Preview only · No card will be consumed.</p>
      </div>
    } @else {
      <section class="surface empty-preview">
        <app-icon name="cards" />
        <h2>No {{ filter().toLowerCase() }} here yet</h2>
        <p>Choose another category to explore the sample collection.</p>
        <button mat-stroked-button (click)="changeFilter('All Cards')">Show all cards</button>
      </section>
    }
    @if (previewMessage()) {
      <p class="preview-message" role="status">{{ previewMessage() }}</p>
    }
  </div>`,
  styles: `
    .card-shelf {
      --card-width: min(72vw, 310px);
      position: relative;
      display: flex;
      gap: 18px;
      overflow-x: auto;
      scroll-snap-type: x mandatory;
      padding: 20px max(20px, calc((min(100vw, 520px) - var(--card-width)) / 2)) 24px;
      margin: 0 -20px;
      scrollbar-width: none;
      align-items: center;
    }
    .card-shelf::-webkit-scrollbar {
      display: none;
    }
    .shelf-card {
      flex: 0 0 var(--card-width);
      background: transparent;
      border: 0;
      padding: 0;
      scroll-snap-align: center;
      cursor: pointer;
      transform: scale(0.94);
      transition: transform 0.2s;
      opacity: 0.9;
    }
    .shelf-card.focused {
      transform: scale(1);
      opacity: 1;
    }
    .shelf-controls {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      color: var(--muted);
      font-size: 12px;
      margin: 0 0 18px;
    }
    .shelf-controls button {
      width: 44px;
      height: 44px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 50%;
      font-size: 24px;
      cursor: pointer;
      color: var(--text);
    }
    .card-description {
      text-align: center;
      padding: 0 12px;
    }
    .card-description h2 {
      font-size: 36px;
      margin: 12px 0 8px;
    }
    .card-description > strong {
      font-size: 15px;
    }
    .card-description > p:not(.sample-note) {
      font-size: 13px;
      margin: 12px auto 22px;
      max-width: 320px;
    }
    .card-description .section-pill {
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
    .section-pill app-icon {
      width: 16px;
      height: 16px;
    }
    .empty-preview {
      text-align: center;
      padding: 40px 16px;
    }
    .empty-preview > app-icon {
      width: 40px;
      height: 40px;
      margin-bottom: 15px;
    }
    .preview-message {
      padding: 12px;
      border: 1px solid var(--border);
      border-radius: 12px;
      color: var(--positive);
      background: var(--surface);
      font-size: 13px;
    }
  `,
})
export class CardsView {
  readonly categories = ['All Cards', 'Upgrades', 'Boosts', 'Sabotage', 'Defense', 'Wildcards'];
  readonly availability = signal('Available');
  readonly filter = signal('All Cards');
  readonly selectedId = signal('hot');
  readonly previewMessage = signal('');
  readonly filtered = computed(() =>
    CARDS.filter(
      (card) =>
        (this.filter() === 'All Cards' || card.category === this.filter()) &&
        (this.availability() === 'Available' || this.availability() === 'Active'
          ? this.availability() === 'Available' || ['hot', 'shield', 'workhorse'].includes(card.id)
          : card.id === 'target'),
    ),
  );
  readonly selected = computed(
    () => this.filtered().find((c) => c.id === this.selectedId()) || this.filtered()[0] || CARDS[0],
  );
  readonly selectedPosition = computed(() =>
    this.filtered().findIndex((c) => c.id === this.selected().id),
  );
  private readonly sheet = inject(MatBottomSheet);
  private readonly element: ElementRef<HTMLElement> = inject(ElementRef);
  changeFilter(value: string) {
    this.filter.set(value);
    this.selectedId.set(this.filtered()[0]?.id || 'hot');
  }
  changeAvailability(value: string) {
    this.availability.set(value);
    this.selectedId.set(this.filtered()[0]?.id || 'hot');
  }
  step(direction: number) {
    const cards = this.filtered();
    if (cards.length)
      this.select(cards[(this.selectedPosition() + direction + cards.length) % cards.length].id);
  }
  select(id: string) {
    this.selectedId.set(id);
    queueMicrotask(() =>
      this.element.nativeElement.querySelector<HTMLElement>(`[data-card="${id}"]`)?.scrollIntoView({
        block: 'nearest',
        inline: 'center',
        behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      }),
    );
  }
  onScroll(event: Event) {
    const shelf = event.target as HTMLElement;
    const center = shelf.scrollLeft + shelf.clientWidth / 2;
    const buttons = Array.from(shelf.querySelectorAll<HTMLElement>('[data-card]'));
    const nearest = buttons.sort(
      (a, b) =>
        Math.abs(a.offsetLeft + a.offsetWidth / 2 - center) -
        Math.abs(b.offsetLeft + b.offsetWidth / 2 - center),
    )[0];
    if (nearest) this.selectedId.set(nearest.dataset['card'] || 'hot');
  }
  openTargets(card: PreviewCard) {
    this.sheet
      .open(TargetSheet, {
        data: card,
        panelClass: 'stadium-sheet',
        ariaLabel: 'Choose a sample player',
      })
      .afterDismissed()
      .subscribe((result) => {
        if (result)
          this.previewMessage.set(
            `Preview: ${result.card} on ${result.player}. No inventory or score was changed.`,
          );
      });
  }
}
