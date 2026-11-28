import { Component, input } from '@angular/core';
@Component({
  selector: 'app-player-art',
  template: `@if (crop()) {
      <svg [attr.viewBox]="crop()" aria-hidden="true">
        <image href="/assets/stadium-roster-reference.png" width="853" height="1844" />
      </svg>
    } @else {
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" fill="#315b46" />
        <ellipse cx="50" cy="50" rx="30" ry="19" transform="rotate(-35 50 50)" fill="#d3dfae" />
        <path
          d="m39 38 22 24m-20-18 8-8m-2 14 8-8m-2 14 8-8"
          fill="none"
          stroke="#315b46"
          stroke-width="3"
        />
      </svg>
    }`,
  styles: `
    :host {
      display: block;
      overflow: hidden;
      border-radius: 10px;
      aspect-ratio: 1;
      background: #cddcb8;
    }
    svg {
      display: block;
      width: 100%;
      height: 100%;
    }
  `,
})
export class PlayerArt {
  readonly crop = input('132 735 140 142');
}
