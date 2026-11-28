import { Component, input } from '@angular/core';
const PATHS: Record<string, string> = {
  players: 'M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm5-2 6 6M8 11h6M11 8v6',
  league:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8M22 21v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  roster: 'm8 3-5 3-2 5 4 2 1-3v11h12V10l1 3 4-2-2-5-5-3c0 4-8 4-8 0Z',
  matchup:
    'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM7 14h2M15 14h2M7 18h2M15 18h2',
  cards: 'm7 3 13 3-3 16-13-3L7 3ZM4 5 2 6l2 15M10 1l12 3-2 13',
  settings:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM9 3l1-2h4l1 2 3 2 2 1 2 3-1 3 1 3-2 3-2 1-3 2-1 2h-4l-1-2-3-2-2-1-2-3 1-3-1-3 2-3 2-1 3-2Z',
  shield: 'm12 2 9 4-1 7c-1 5-8 9-8 9S5 18 4 13L3 6l9-4Z',
  bolt: 'm13 2-9 12h7l-1 8 10-13h-7l0-7Z',
  chart: 'm3 17 6-6 4 4 8-10M15 5h6v6',
  chevron: 'm9 5 7 7-7 7',
  close: 'm6 6 12 12M6 18 18 6',
  crown: 'm3 6 4 3 5-6 5 6 4-3-3 12H6L3 6Z',
};
@Component({
  selector: 'app-icon',
  template: `<svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path [attr.d]="paths[name()] || paths['cards']" />
  </svg>`,
  styles: `
    :host {
      display: inline-flex;
      width: 24px;
      height: 24px;
      flex-shrink: 0;
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class StadiumIcon {
  readonly name = input('cards');
  readonly paths = PATHS;
}
