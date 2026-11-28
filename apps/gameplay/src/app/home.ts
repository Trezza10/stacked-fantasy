import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
@Component({
  standalone: true,
  imports: [MatButtonModule, RouterLink],
  template: `
    <div class="eyebrow">YOUR NEXT SEASON STARTS HERE</div>
    <h1>A new way<br />to play fantasy.</h1>
    <p class="intro">Build your roster. Find your edge. Stack the game in your favor.</p>
    <section class="hero" aria-label="Development preview">
      <div class="pitch" aria-hidden="true">
        <div class="yard one"></div>
        <div class="yard two"></div>
        <div class="yard three"></div>
        <span class="field-mark">S.</span>
      </div>
      <div class="hero-caption">
        <span class="eyebrow">STADIUM / FIRST LOOK</span>
        <h2>Your home field.</h2>
        <p>The foundation is here. Your league comes next.</p>
      </div>
    </section>

    <div class="section-top">
      <h2>Make it yours</h2>
      <span class="muted">ONE FEATURE AT A TIME</span>
    </div>
    <div class="feature-grid">
      <a routerLink="/roster"
        ><span aria-hidden="true">▦</span>
        <h3>Your roster</h3>
        <p>A place for every playmaker.</p></a
      ><a routerLink="/cards"
        ><span aria-hidden="true">▱</span>
        <h3>Your cards</h3>
        <p>A little strategy. A big moment.</p></a
      >
    </div>
    <p class="footnote">Starter preview · No league or scoring data has been created.</p>
  `,
})
export class Home {}
