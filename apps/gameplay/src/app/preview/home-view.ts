import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlayerArt } from './art';
import { PreviewCardFace } from './card';
import { StadiumIcon } from './icon';
import { CARDS, STARTERS, STANDINGS } from './preview-data';
@Component({
  imports: [RouterLink, PlayerArt, PreviewCardFace, StadiumIcon],
  template: `<div class="preview-page">
    <h1>League Home</h1>
    <div class="league-context">
      <span>Riverside Fantasy League</span
      ><a routerLink="/activity">Activity <app-icon name="chevron" /></a>
    </div>
    <a class="home-matchup" routerLink="/matchup" aria-label="View sample Week 08 matchup"
      ><span class="matchup-week">Week 08 · Projected</span>
      <div>
        <span><strong>Gridiron Kings</strong><b>134.7</b></span
        ><small>vs.</small><span><strong>Maplewood Rams</strong><b>140.9</b></span>
      </div></a
    >
    <div class="section-heading">
      <h2>Cards</h2>
      <a routerLink="/cards">5 available <app-icon name="chevron" /></a>
    </div>
    <div class="home-cards" aria-label="Sample playable cards">
      @for (card of cards; track card.id) {
        <a routerLink="/cards" [attr.aria-label]="'Browse ' + card.name"
          ><app-preview-card [card]="card" [compact]="true"
        /></a>
      }
    </div>
    <section class="surface home-lineup">
      <div class="section-heading">
        <h2>Lineup</h2>
        <a routerLink="/roster">Team <app-icon name="chevron" /></a>
      </div>
      @for (player of players; track player.id) {
        <a class="compact-player" routerLink="/roster"
          ><span class="position-tag">{{ player.slot }}</span
          ><app-player-art [crop]="player.crop" /><span class="player-name"
            ><strong>{{ player.name }}</strong
            ><small>{{ player.team }} · {{ player.position }}</small></span
          ><strong class="row-score">{{ player.projection }}</strong></a
        >
      }
    </section>
    <section class="surface">
      <div class="section-heading">
        <h2>Standings</h2>
        <a routerLink="/standings">Full standings <app-icon name="chevron" /></a>
      </div>
      @for (team of standings; track team.name; let i = $index) {
        <div class="standing-row" [class.leading]="i === 0">
          <span class="rank">{{ i + 1 }}</span><span class="mini-crest">{{ team.mark }}</span
          ><strong>{{ team.name }}</strong
          ><span>{{ team.record }}</span
          ><span>{{ team.points }}</span>
        </div>
      }
    </section>
    <div class="league-links">
      <a routerLink="/players" [queryParams]="{ tab: 'Free agents' }">Free agents</a
      ><a routerLink="/players" [queryParams]="{ tab: 'Drafts' }">Acquisition drafts</a
      ><a routerLink="/trades">Trades</a><a routerLink="/profile">Profile & settings</a>
    </div>
  </div>`,
  styles: `
    .league-context {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 8px;
      min-height: 28px;
      margin-bottom: 8px;
      color: var(--muted);
      font-size: 12px;
    }
    .league-context a {
      display: flex;
      align-items: center;
      color: var(--positive);
      text-decoration: none;
      min-height: 36px;
    }
    .league-context app-icon {
      width: 14px;
      height: 14px;
    }
    .home-matchup {
      display: block;
      padding: 10px 12px;
      border: 1px solid var(--border);
      border-radius: 12px;
      background: var(--surface);
      color: var(--text);
      text-decoration: none;
    }
    .matchup-week {
      display: block;
      text-align: center;
      font-size: 11px;
      color: var(--muted);
      margin-bottom: 6px;
    }
    .home-matchup > div {
      display: grid;
      grid-template-columns: 1fr 20px 1fr;
      text-align: center;
      gap: 4px;
      align-items: center;
    }
    .home-matchup strong {
      display: block;
      font-size: 13px;
    }
    .home-matchup b {
      font:
        italic 700 32px/1.1 'Barlow Condensed',
        sans-serif;
    }
    .home-matchup small {
      color: var(--muted);
    }
    .section-heading h2 {
      font-size: 22px;
    }
    .section-heading a {
      min-height: 32px;
      font-size: 12px;
    }
    .home-cards {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      align-items: center;
      margin: 0 0 12px;
    }
    .home-cards a {
      width: 84px;
      max-width: 100%;
      margin: auto;
      text-decoration: none;
    }
    .home-cards a:nth-child(2) {
      width: 92px;
    }
    .home-lineup .compact-player {
      min-height: 54px;
      padding: 6px 0;
    }
    .home-lineup app-player-art {
      width: 28px;
    }
    .home-lineup .position-tag {
      min-width: 25px;
      padding: 3px;
      font-size: 12px;
    }
    .home-lineup .player-name small {
      font-size: 12px;
    }
    .home-lineup .row-score {
      font-size: 16px;
    }
    .league-links {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .league-links a {
      display: flex;
      align-items: center;
      min-height: 44px;
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 8px;
      font-size: 13px;
      font-weight: 600;
      color: var(--positive);
      text-decoration: none;
      background: var(--surface);
    }
  `,
})
export class LeagueHomeView {
  readonly cards = [CARDS[1], CARDS[0], CARDS[2]];
  readonly players = [STARTERS[0], STARTERS[1], STARTERS[3], STARTERS[5]];
  readonly standings = STANDINGS.slice(0, 3);
}
