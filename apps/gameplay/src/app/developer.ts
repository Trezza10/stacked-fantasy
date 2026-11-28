import { App } from './app';
import { StatusApi, ServiceStatus } from './api/status-api';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { ServiceHealthPanel } from './service-health-panel';
import { RouterLink } from '@angular/router';

@Component({
  standalone: true,
  imports: [MatButtonModule, ServiceHealthPanel, RouterLink],
  template: `<h1>Developer settings</h1>
    <section class="connection">
      <h2>Appearance</h2>
      <button
        mat-stroked-button
        (click)="theme.toggleTheme()"
        [attr.aria-pressed]="theme.dark()"
        aria-label="Toggle night theme"
      >
        {{ theme.dark() ? 'Day mode' : 'Night mode' }}
      </button>
    </section>
    <section class="connection" aria-labelledby="connection-heading">
      <div class="section-top">
        <h2 id="connection-heading">Connection check</h2>
        <span class="badge">DEVELOPMENT</span>
      </div>
      <p class="status" role="status">{{ message() }}</p>
      @if (status(); as response) {
        <dl>
          <div>
            <dt>UI gateway</dt>
            <dd>Connected</dd>
          </div>
          <div>
            <dt>League service</dt>
            <dd>{{ response.league.environment }}</dd>
          </div>
          <div>
            <dt>Last checked</dt>
            <dd>{{ checkedAt() }}</dd>
          </div>
        </dl>
      }
      <button mat-flat-button (click)="checkConnection()" [disabled]="loading()">
        {{ loading() ? 'Checking…' : 'Check connection' }}
      </button>
    </section>
    <app-service-health />
    <section class="connection">
      <h2>Football data</h2>
      <a mat-stroked-button routerLink="/developer/players">Inspect player directory</a>
    </section>`,
})
export class Developer {
  readonly theme = inject(App);
  private readonly http = inject(StatusApi);
  readonly status = signal<ServiceStatus | null>(null);
  readonly loading = signal(false);
  readonly message = signal('');
  readonly checkedAt = signal('');
  constructor() {
    this.checkConnection();
  }
  checkConnection() {
    this.loading.set(true);
    this.status.set(null);
    this.message.set('Connecting through the UI gateway…');
    this.http.getStatus().subscribe({
      next: (response) => {
        this.status.set(response);
        this.checkedAt.set(new Date(response.league.checkedAt).toLocaleTimeString());
        this.message.set('Web app, gateway and league service are talking.');
        this.loading.set(false);
      },
      error: () => {
        this.message.set('Backend unavailable. Start the development services and try again.');
        this.loading.set(false);
      },
    });
  }
}
