import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { App } from '../app';
import { PlayerArt } from './art';
import { StadiumIcon } from './icon';
import { STARTERS, STANDINGS } from './preview-data';

@Component({
  imports: [MatDialogModule, MatButtonModule],
  template: `<h2 mat-dialog-title>{{ title }}</h2>
    <mat-dialog-content
      ><p>
        This is an interactive design preview. No request has been sent and no league data has
        changed.
      </p></mat-dialog-content
    ><mat-dialog-actions
      ><button mat-flat-button mat-dialog-close>Got it</button></mat-dialog-actions
    >`,
})
export class PreviewNotice {
  readonly title = inject<string>(MAT_DIALOG_DATA);
}

@Component({
  imports: [RouterLink, MatButtonModule, PlayerArt, StadiumIcon],
  template: `<div class="preview-page">
    <a class="back-link" routerLink="/league">‹ League Home</a>
    <h1>{{ title }}</h1>
    <p class="page-subtitle">Riverside Fantasy League</p>
    @switch (kind) {
      @case ('standings') {
        <div class="segments" aria-label="Standings view">
          @for (tab of ['Overall', 'Divisions', 'Playoff Race']; track tab) {
            <button
              [class.selected]="tab === selected()"
              [attr.aria-pressed]="tab === selected()"
              (click)="selected.set(tab)"
            >
              {{ tab }}
            </button>
          }
        </div>
        <div class="podium">
          @for (index of [1, 0, 2]; track index) {
            <div class="podium-card" [class.winner]="index === 0">
              <span class="place">{{ index + 1 }}</span><span class="podium-mark"
                ><app-icon [name]="index === 0 ? 'crown' : index === 1 ? 'shield' : 'bolt'"
              /></span>
              <h2>{{ teams[index].name }}</h2>
              <p>{{ teams[index].record }}</p>
              <strong>{{ teams[index].points }}</strong><span class="section-pill"
                >W{{ 4 - index }}</span
              >
            </div>
          }
        </div>
        <section class="surface standings-table">
          <div class="standing-row table-heading">
            <span>#</span><strong>TEAM</strong><span>REC</span><span>PF</span>
          </div>
          @for (team of teams; track team.name; let i = $index) {
            @if (i === 4) {
              <p class="playoff-line">PLAYOFFS · TOP 4</p>
            }
            <div class="standing-row" [class.leading]="i < 4">
              <span class="rank">{{ i + 1 }}</span><strong>{{ team.name }}</strong
              ><span>{{ team.record }}</span
              ><span>{{ team.points }}</span>
            </div>
          }
        </section>
        <p class="sample-note">
          {{ selected() === 'Overall' ? 'Overall ranking' : selected() }} · Sample standings
        </p>
      }
      @case ('waivers') {
        <section class="surface waiver-summary">
          <div><span>Waiver Priority</span><strong>#3</strong></div>
          <div><span>FAAB remaining</span><strong>$72</strong></div>
        </section>
        <label class="search-label" for="player-search">Search available players</label
        ><input
          id="player-search"
          #search
          class="preview-input"
          placeholder="Search players or teams"
          (input)="query.set(search.value)"
        />
        <div class="category-filters" aria-label="Position filter">
          @for (position of ['All', 'QB', 'RB', 'WR', 'TE']; track position) {
            <button
              [class.selected]="selected() === position"
              [attr.aria-pressed]="selected() === position"
              (click)="selected.set(position)"
            >
              {{ position }}
            </button>
          }
        </div>
        <h2>Trending Adds</h2>
        <div class="trending-players">
          @for (player of players.slice(0, 3); track player.id) {
            <div>
              <app-player-art [crop]="player.crop" /><strong>{{ player.name }}</strong
              ><small>{{ player.position }} · {{ player.team }}</small>
            </div>
          }
        </div>
        <h2>Available Players</h2>
        @for (player of filteredPlayers(); track player.id) {
          <div class="surface available-player">
            <span class="position-tag">{{ player.slot }}</span><app-player-art
              [crop]="player.crop"
            /><span class="player-name"
              ><strong>{{ player.name }}</strong
              ><small>{{ player.team }} · {{ player.position }}</small></span
            ><strong>{{ player.projection }}</strong
            ><button
              class="small-action"
              (click)="notice('Claim preview')"
              [attr.aria-label]="'Preview claim for ' + player.name"
            >
              +
            </button>
          </div>
        } @empty {
          <section class="surface"><p>No sample players match your search.</p></section>
        }
      }
      @case ('trades') {
        <div class="segments" aria-label="Trade view">
          @for (tab of ['Incoming', 'Outgoing', 'New Trade']; track tab) {
            <button
              [class.selected]="selected() === tab"
              [attr.aria-pressed]="selected() === tab"
              (click)="selected.set(tab)"
            >
              {{ tab }}
            </button>
          }
        </div>
        <section class="surface">
          <h2>You Send</h2>
          @for (player of players.slice(1, 3); track player.id) {
            <div class="compact-player">
              <span class="position-tag">{{ player.slot }}</span><app-player-art
                [crop]="player.crop"
              /><span class="player-name"
                ><strong>{{ player.name }}</strong
                ><small>{{ player.team }} · {{ player.position }}</small></span
              ><strong class="row-score">{{ player.projection }}</strong>
            </div>
          }
        </section>
        <div class="trade-direction" aria-hidden="true">⇄</div>
        <section class="surface">
          <h2>You Receive</h2>
          @for (player of players.slice(3, 5); track player.id) {
            <div class="compact-player">
              <span class="position-tag">{{ player.slot }}</span><app-player-art
                [crop]="player.crop"
              /><span class="player-name"
                ><strong>{{ player.name }}</strong
                ><small>{{ player.team }} · {{ player.position }}</small></span
              ><strong class="row-score">{{ player.projection }}</strong>
            </div>
          }
        </section>
        <section class="surface projection-change">
          <div>
            <h2>Projected Change</h2>
            <p>Illustrative weekly comparison</p>
          </div>
          <strong>−1.6</strong>
        </section>
        <label class="search-label" for="trade-note">Add a note (optional)</label
        ><textarea
          id="trade-note"
          class="preview-input"
          rows="2"
          placeholder="A little context for the other manager…"
        ></textarea
        ><button mat-flat-button class="wide-action" (click)="notice('Trade preview')">
          Preview Trade
        </button>
        <h2 class="spaced-heading">Recent Trades</h2>
        <section class="surface">
          <strong>Gibbs for Cook</strong>
          <p>Sample completed trade · Oct 21</p>
          <strong>Olave for Adams</strong>
          <p>Sample accepted trade · Oct 18</p>
        </section>
      }
      @case ('activity') {
        <section class="surface activity-highlight">
          <div>
            <span class="muted-label">MOST PLAYED CARD THIS WEEK</span>
            <h2>Hot Hand</h2>
            <p>Played <strong>14 times</strong> in this sample league</p>
          </div>
          <app-icon name="bolt" />
        </section>
        <div class="segments" aria-label="Activity filter">
          @for (tab of ['All', 'Cards', 'Trades', 'Waivers']; track tab) {
            <button
              [class.selected]="selected() === tab"
              [attr.aria-pressed]="selected() === tab"
              (click)="selected.set(tab)"
            >
              {{ tab }}
            </button>
          }
        </div>
        <h2>Recent Activity</h2>
        @for (event of filteredEvents(); track event.title) {
          <article class="surface activity-item">
            <span class="activity-icon"><app-icon [name]="event.icon" /></span>
            <div>
              <h3>{{ event.title }}</h3>
              <p>{{ event.detail }}</p>
              <small>{{ event.time }} · Sample event</small>
            </div>
          </article>
        }
      }
      @case ('profile') {
        <section class="profile-hero">
          <span class="profile-mark"><app-icon name="crown" /></span>
          <div>
            <h2>Gridiron Kings</h2>
            <p>Jake Miller · Sample manager</p>
            <strong>5–2 <span>1,012.4</span></strong
            ><small>Record <span>Points For</span></small>
          </div>
        </section>
        <section class="surface profile-menu">
          @for (
            item of ['Account', 'Notifications', 'Scoring & Rules', 'Help & Support'];
            track item
          ) {
            <button (click)="notice(item + ' preview')">
              <app-icon name="settings" /><strong>{{ item }}</strong
              ><app-icon name="chevron" />
            </button>
          }
          <a routerLink="/developer"
            ><app-icon name="settings" /><strong>Developer settings</strong
            ><app-icon name="chevron"
          /></a>
        </section>
        <section class="surface">
          <h2>Theme</h2>
          <p>Choose your app appearance</p>
          <div class="segments">
            <button
              [class.selected]="!theme.dark()"
              [attr.aria-pressed]="!theme.dark()"
              (click)="setTheme(false)"
            >
              Stadium Day</button
            ><button
              [class.selected]="theme.dark()"
              [attr.aria-pressed]="theme.dark()"
              (click)="setTheme(true)"
            >
              Stadium Night
            </button>
          </div>
        </section>
        <section class="surface">
          <h2>App Preferences</h2>
          @for (pref of preferences; track pref) {
            <div class="preference-row">
              <div>
                <strong>{{ pref }}</strong><small>Preview preference</small>
              </div>
              <button
                role="switch"
                [attr.aria-label]="pref"
                [attr.aria-checked]="enabled().includes(pref)"
                class="preview-switch"
                [class.on]="enabled().includes(pref)"
                (click)="togglePreference(pref)"
              >
                <span></span>
              </button>
            </div>
          }
        </section>
      }
    }
    <p class="sample-note">Design preview · Sample data. No league transactions are submitted.</p>
  </div>`,
  styles: `
    .back-link {
      display: inline-block;
      font-size: 12px;
      color: var(--positive);
      margin-bottom: 8px;
      text-decoration: none;
      min-height: 28px;
    }
    .podium {
      display: flex;
      align-items: center;
      gap: 6px;
      margin: 24px -6px;
    }
    .podium-card {
      width: 33.3%;
      border: 4px solid #f7efdc;
      border-radius: 15px;
      background: linear-gradient(140deg, #dce6c6, #aabe8a);
      color: #183d2d;
      text-align: center;
      padding: 12px 5px;
      min-height: 190px;
      box-shadow: 0 5px 10px #0002;
    }
    .podium-card.winner {
      min-height: 220px;
      background: linear-gradient(140deg, #3c7a49, #163f2e);
      color: #fff8e6;
    }
    .podium-card h2 {
      font-size: 21px;
      margin: 9px 0;
    }
    .podium-card p {
      color: inherit;
      font-size: 12px;
      margin: 0;
    }
    .podium-card > strong {
      font-size: 12px;
      display: block;
      margin: 4px 0 9px;
    }
    .podium-card .section-pill {
      font-size: 11px;
      color: #183d2d;
      background: #dce6ce;
    }
    .place {
      display: block;
      font:
        italic 700 23px 'Barlow Condensed',
        sans-serif;
    }
    .podium-mark {
      display: grid;
      place-items: center;
      margin: 5px auto;
      width: 48px;
      height: 48px;
      background: #254e43;
      border: 1px solid #d2dfb6;
      border-radius: 12px;
      color: #e2ecbe;
    }
    .podium-mark app-icon {
      width: 32px;
      height: 32px;
    }
    .standings-table .standing-row {
      grid-template-columns: 24px 1fr 34px 56px;
      font-size: 11px;
    }
    .table-heading {
      color: var(--muted);
      font-size: 10px;
    }
    .playoff-line {
      text-align: center;
      font-size: 11px;
      letter-spacing: 0.08em;
      color: var(--positive);
      margin: 14px 0;
      border-top: 1px solid var(--border);
      padding-top: 12px;
    }
    .waiver-summary {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .waiver-summary > div + div {
      border-left: 1px solid var(--border);
      padding-left: 20px;
    }
    .waiver-summary span {
      font-size: 12px;
      color: var(--muted);
    }
    .waiver-summary strong {
      display: block;
      font:
        italic 700 38px 'Barlow Condensed',
        sans-serif;
    }
    .trending-players {
      display: flex;
      gap: 9px;
      margin: 16px 0 25px;
    }
    .trending-players > div {
      width: 33.3%;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 12px;
      overflow: hidden;
      padding-bottom: 9px;
    }
    .trending-players strong {
      display: block;
      padding: 8px 8px 0;
      font:
        italic 700 18px/1 'Barlow Condensed',
        sans-serif;
    }
    .trending-players small {
      font-size: 10px;
      padding: 0 8px;
    }
    .available-player {
      display: flex;
      align-items: center;
      gap: 7px;
      padding: 12px 9px !important;
      margin-bottom: 8px !important;
    }
    .available-player app-player-art {
      width: 40px;
      flex-shrink: 0;
    }
    .available-player .position-tag {
      min-width: 26px;
      padding: 4px;
      font-size: 11px;
    }
    .available-player > strong {
      font-size: 16px;
    }
    .available-player .small-action {
      width: 30px;
      min-height: 34px;
      padding: 0;
      font-size: 22px;
    }
    .available-player .player-name strong {
      font-size: 13px;
    }
    .available-player .player-name small {
      font-size: 10px;
    }
    .trade-direction {
      text-align: center;
      color: var(--positive);
      font-size: 32px;
      line-height: 1;
      margin: -6px 0 12px;
    }
    .projection-change {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .projection-change h2 {
      margin: 0;
    }
    .projection-change p {
      font-size: 11px;
      margin: 5px 0 0;
    }
    .projection-change > strong {
      font:
        italic 700 30px 'Barlow Condensed',
        sans-serif;
    }
    .activity-highlight {
      display: flex;
      gap: 15px;
      align-items: center;
    }
    .activity-highlight h2 {
      font-size: 36px;
      margin: 8px 0;
    }
    .activity-highlight p {
      font-size: 13px;
      margin: 0;
    }
    .activity-highlight > app-icon {
      width: 64px;
      height: 64px;
      color: var(--positive);
    }
    .activity-item {
      display: flex;
      gap: 12px;
    }
    .activity-icon {
      display: grid;
      place-items: center;
      background: var(--accent-soft);
      border-radius: 12px;
      width: 42px;
      height: 42px;
      flex-shrink: 0;
      color: var(--positive);
    }
    .activity-item h3 {
      font:
        italic 700 23px/1.1 'Barlow Condensed',
        sans-serif;
      margin: 0 0 6px;
    }
    .activity-item p {
      font-size: 13px;
      margin: 0 0 6px;
    }
    .activity-item small {
      font-size: 11px;
      color: var(--muted);
    }
    .profile-hero {
      display: flex;
      gap: 15px;
      align-items: center;
      background: linear-gradient(130deg, #315b42, #14382a);
      color: #faf4e4;
      padding: 22px 16px;
      border: 1px solid #718b64;
      border-radius: 18px;
      margin: 20px 0;
    }
    .profile-mark {
      width: 70px;
      height: 80px;
      border: 3px solid #d3dcaf;
      border-radius: 15px;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .profile-mark app-icon {
      width: 48px;
      height: 48px;
    }
    .profile-hero h2 {
      font-size: 30px;
      margin: 0;
    }
    .profile-hero p {
      color: #d5dfd2;
      font-size: 11px;
      margin: 6px 0;
    }
    .profile-hero strong {
      font:
        italic 700 25px 'Barlow Condensed',
        sans-serif;
    }
    .profile-hero small {
      display: block;
      font-size: 10px;
    }
    .profile-hero span + span,
    .profile-hero strong span,
    .profile-hero small span {
      margin-left: 24px;
    }
    .profile-menu button,
    .profile-menu a {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      background: none;
      border: 0;
      border-bottom: 1px solid var(--border);
      color: var(--text);
      padding: 15px 0;
      text-align: left;
      text-decoration: none;
      cursor: pointer;
    }
    .profile-menu strong {
      flex: 1;
      font:
        italic 700 23px 'Barlow Condensed',
        sans-serif;
    }
    .preference-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 14px 0;
      border-top: 1px solid var(--border);
      gap: 12px;
    }
    .preference-row strong {
      font-size: 13px;
    }
    .preference-row small {
      display: block;
      font-size: 11px;
      color: var(--muted);
    }
    .preview-switch {
      border: 1px solid var(--border);
      width: 45px;
      height: 26px;
      border-radius: 18px;
      padding: 3px;
      background: var(--border);
      flex-shrink: 0;
    }
    .preview-switch span {
      display: block;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background: var(--surface);
    }
    .preview-switch.on {
      background: var(--positive);
    }
    .preview-switch.on span {
      margin-left: auto;
    }
  `,
})
export class ExtraViews {
  private readonly data = inject(ActivatedRoute).snapshot.data;
  readonly kind = this.data['kind'] as string;
  readonly title = this.data['title'] as string;
  readonly theme = inject(App);
  private readonly dialog = inject(MatDialog);
  readonly teams = STANDINGS;
  readonly players = STARTERS;
  readonly selected = signal(
    this.kind === 'waivers'
      ? 'All'
      : this.kind === 'trades'
        ? 'New Trade'
        : this.kind === 'standings'
          ? 'Overall'
          : 'All',
  );
  readonly query = signal('');
  readonly enabled = signal(['Injury Alerts', 'Card Play Confirmations']);
  readonly preferences = ['Injury Alerts', 'Live Score Vibration', 'Card Play Confirmations'];
  readonly filteredPlayers = computed(() =>
    STARTERS.filter(
      (p) =>
        (this.selected() === 'All' || p.position === this.selected()) &&
        `${p.name} ${p.team}`.toLowerCase().includes(this.query().toLowerCase()),
    ),
  );
  readonly events = [
    {
      type: 'Cards',
      icon: 'bolt',
      title: 'Mike played Hot Hand',
      detail: 'On Saquon Barkley · Weekly boost',
      time: '8m ago',
    },
    {
      type: 'Waivers',
      icon: 'roster',
      title: 'Jordan added a playmaker',
      detail: 'A sample waiver claim was completed.',
      time: '22m ago',
    },
    {
      type: 'Trades',
      icon: 'league',
      title: 'Trade accepted',
      detail: 'James Cook for Chris Olave',
      time: '36m ago',
    },
    {
      type: 'Cards',
      icon: 'shield',
      title: 'Shield protected Justin Jefferson',
      detail: 'A sample defense card in action.',
      time: '1h ago',
    },
  ];
  readonly filteredEvents = computed(() =>
    this.events.filter((e) => this.selected() === 'All' || e.type === this.selected()),
  );
  notice(title: string) {
    this.dialog.open(PreviewNotice, {
      data: title,
      width: '380px',
      maxWidth: 'calc(100vw - 28px)',
      panelClass: 'stadium-dialog',
    });
  }
  setTheme(dark: boolean) {
    if (this.theme.dark() !== dark) this.theme.toggleTheme();
  }
  togglePreference(pref: string) {
    this.enabled.update((values) =>
      values.includes(pref) ? values.filter((p) => p !== pref) : [...values, pref],
    );
  }
}
