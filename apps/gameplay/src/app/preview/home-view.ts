import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlayerArt } from './art';
import { PreviewCardFace } from './card';
import { StadiumIcon } from './icon';
import { CARDS, STARTERS, STANDINGS } from './preview-data';
@Component({
  imports: [RouterLink, PlayerArt, PreviewCardFace, StadiumIcon],
  template: ` <div class="preview-page">
    <h1>League Home</h1>
    <p class="page-subtitle">Riverside Fantasy League</p>
    <a
      class="surface matchup-summary"
      routerLink="/matchup"
      aria-label="View sample Week 08 matchup"
      ><span class="section-pill">WEEK 08 MATCHUP</span>
      <div class="matchup-pair">
        <div class="team-summary">
          <span class="team-crest"><app-icon name="crown" /></span><strong>Gridiron Kings</strong
          ><small>You (5–2)</small>
        </div>
        <div class="score-summary"><strong>134.7</strong><span>Proj.</span></div>
        <span class="score-divider"></span>
        <div class="score-summary"><strong>140.9</strong><span>Proj.</span></div>
        <div class="team-summary">
          <span class="team-crest rival"><app-icon name="shield" /></span
          ><strong>Maplewood Rams</strong><small>Jake M. (4–3)</small>
        </div>
      </div></a
    >
    <div class="section-heading">
      <h2>Playable Cards</h2>
      <a routerLink="/cards">3 Available <app-icon name="chevron" /></a>
    </div>
    <div class="home-cards" aria-label="Sample playable cards">
      @for (card of cards; track card.id) {
        <a routerLink="/cards" [attr.aria-label]="'Browse ' + card.name"
          ><app-preview-card [card]="card"
        /></a>
      }
    </div>
    <section class="surface">
      <div class="section-heading">
        <h2>Your Lineup</h2>
        <a routerLink="/roster">Proj. <strong>134.7</strong></a>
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
      <a routerLink="/players">Player Directory</a>
      <a routerLink="/waivers">Waiver Wire</a><a routerLink="/trades">Trade Center</a
      ><a routerLink="/activity">League Activity</a><a routerLink="/profile">Team Profile</a>
    </div>
    <p class="sample-note">Design preview · Illustrative players, scores and league data.</p>
  </div>`,
  styles: `
    .matchup-summary {
      display: block;
      text-align: center;
      text-decoration: none;
      color: var(--text);
    }
    .matchup-pair {
      display: grid;
      grid-template-columns: 1fr 1fr 1px 1fr 1fr;
      gap: 6px;
      align-items: center;
      margin-top: 18px;
    }
    .team-summary {
      display: flex;
      align-items: center;
      flex-direction: column;
      gap: 4px;
      min-width: 0;
    }
    .team-summary strong {
      font:
        italic 700 16px/1.1 'Barlow Condensed',
        sans-serif;
    }
    .team-summary small {
      font-size: 10px;
      color: var(--muted);
    }
    .team-crest {
      display: grid;
      place-items: center;
      width: 40px;
      height: 40px;
      border: 1px solid #a4bd8d;
      border-radius: 12px;
      background: #254e43;
      color: #e2efba;
    }
    .team-crest app-icon {
      width: 28px;
      height: 28px;
    }
    .rival {
      background: #5f6041;
    }
    .score-summary strong {
      font:
        italic 700 30px/1 'Barlow Condensed',
        sans-serif;
    }
    .score-summary span {
      display: block;
      color: var(--muted);
      font-size: 11px;
      margin-top: 6px;
    }
    .score-divider {
      height: 54px;
      background: var(--border);
    }
    .home-cards {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0 -14px 24px;
      padding: 6px 0;
    }
    .home-cards a {
      width: 31%;
      flex-shrink: 0;
      text-decoration: none;
    }
    .home-cards a:nth-child(2) {
      width: 38%;
      z-index: 1;
      transform: scale(1.04);
    }
    .home-cards app-preview-card {
      font-size: 12px;
    }
    .league-links {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    .league-links a {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px;
      color: var(--positive);
      text-decoration: none;
      font-size: 13px;
      font-weight: 600;
    }
  `,
})
export class LeagueHomeView {
  readonly cards = [CARDS[1], CARDS[0], CARDS[2]];
  readonly players = [STARTERS[0], STARTERS[1], STARTERS[3], STARTERS[5]];
  readonly standings = STANDINGS.slice(0, 3);
  readonly expanded = signal(false);
}
