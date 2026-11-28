import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
@Component({
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  template: `<div class="eyebrow">STADIUM / DEVELOPMENT PREVIEW</div>
    <h1>{{ title }}</h1>
    <section class="empty-state">
      <div class="empty-symbol" aria-hidden="true">{{ symbol }}</div>
      <h2>{{ heading }}</h2>
      <p>{{ description }}</p>
      <a mat-flat-button routerLink="/league">Back to league</a>
    </section>
    <p class="footnote">This is a navigation placeholder. Gameplay arrives in future tickets.</p>`,
})
export class FeaturePlaceholder {
  private readonly data = inject(ActivatedRoute).snapshot.data;
  readonly title = this.data['title'];
  readonly symbol = this.data['symbol'];
  readonly heading = this.data['heading'];
  readonly description = this.data['description'];
}
