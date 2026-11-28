import { Component, input } from '@angular/core';
import { PreviewCard } from './preview-data';
import { StadiumIcon } from './icon';
@Component({
  selector: 'app-preview-card',
  imports: [StadiumIcon],
  template: `<div
    class="physical-card"
    [class.compact]="compact()"
    [class.clay]="card().art === 'sabotage'"
    [class.olive]="card().art === 'upgrade'"
  >
    <div class="card-band">
      <app-icon [name]="card().icon" /><span>{{ categoryLabel() }}</span>
    </div>
    <div class="card-art">
      <svg preserveAspectRatio="xMidYMid slice" [attr.viewBox]="crop()" aria-hidden="true">
        <image href="/assets/stadium-shelf-reference.png" width="853" height="1844" />
      </svg>
    </div>
    <div class="card-title">{{ card().name }}<span></span></div>
  </div>`,
  styles: `
    :host {
      display: block;
      width: 100%;
    }
    .physical-card {
      aspect-ratio: 5/7;
      container-type: inline-size;
      border: 6px solid #f7efdc;
      border-radius: 17px;
      overflow: hidden;
      background: #164d38;
      color: #fff9e9;
      box-shadow: 0 10px 20px #0002;
      display: flex;
      flex-direction: column;
      position: relative;
    }
    .clay {
      background: #713d34;
    }
    .olive {
      background: #435a36;
    }
    .card-band {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 9px;
      font-family: 'Barlow Condensed', sans-serif;
      font-style: italic;
      font-weight: 700;
      font-size: clamp(9px, 8cqw, 19px);
      text-transform: uppercase;
      z-index: 1;
    }
    .card-band app-icon {
      width: 20px;
      height: 20px;
    }
    .card-art {
      flex: 1;
      min-height: 0;
      overflow: hidden;
      background: #d4deb6;
    }
    .card-art svg {
      width: 100%;
      height: 100%;
      display: block;
    }
    .compact .card-band {
      padding: 4px;
      gap: 3px;
    }
    .compact .card-band app-icon {
      width: 12px;
      height: 12px;
    }
    .card-title {
      font:
        italic 700 clamp(15px, 17cqw, 43px)/0.95 'Barlow Condensed',
        sans-serif;
      text-transform: uppercase;
      padding: 12px 8px 17px;
      text-align: center;
      letter-spacing: -0.025em;
    }
    .card-title span {
      display: block;
      width: 75%;
      height: 5px;
      background: #c9dc91;
      transform: rotate(-5deg);
      margin: 8px auto 0;
      border-radius: 50%;
    }
  `,
})
export class PreviewCardFace {
  readonly compact = input(false);
  readonly card = input.required<PreviewCard>();
  crop() {
    return this.card().art === 'hot'
      ? '250 500 355 235'
      : this.card().art === 'upgrade'
        ? '18 540 196 165'
        : '644 540 190 170';
  }
  categoryLabel() {
    return this.card().category === 'Boosts'
      ? 'Weekly boost'
      : this.card().category === 'Upgrades'
        ? 'Upgrade'
        : this.card().category;
  }
}
