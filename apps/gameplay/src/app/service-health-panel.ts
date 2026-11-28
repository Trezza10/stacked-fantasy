import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatButtonModule } from '@angular/material/button';
import { StatusApi, ServiceHealthOverview } from './api/status-api';

@Component({
  selector: 'app-service-health',
  imports: [MatButtonModule],
  template: `<section class="connection" aria-labelledby="services-heading">
    <div class="section-top">
      <h2 id="services-heading">Microservices</h2>
      <span class="badge">DEVELOPMENT</span>
    </div>
    <p>Health at the last check. Planned services are listed separately from running services.</p>
    <div aria-live="polite" [attr.aria-busy]="loading()">
      @if (loading()) {
        <p>Checking services…</p>
      }
      @if (error()) {
        <p class="service-error">
          Service status unavailable. Check the gateway connection and retry.
        </p>
      }
      @if (overview(); as result) {
        <ul aria-label="Microservice status">
          @for (service of result.services; track service.id) {
            <li [attr.data-service]="service.id">
              <span>{{ service.name }}</span><strong
                [class.healthy]="service.status === 'healthy'"
                [class.unavailable]="service.status === 'unavailable'"
                >{{ label(service.status) }}</strong
              >
            </li>
          }
        </ul>
        <p class="last-checked">Last checked: {{ checkedAt() }}</p>
      }
    </div>
    <button mat-stroked-button (click)="refresh()" [disabled]="loading()">
      {{ loading() ? 'Checking services…' : 'Refresh service status' }}
    </button>
  </section>`,
  styles: `
    ul {
      list-style: none;
      padding: 0;
      margin: 0 0 12px;
    }
    li {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 12px 0;
      border-bottom: 1px solid var(--border);
      font-size: 13px;
    }
    li > span {
      min-width: 0;
    }
    strong {
      color: var(--muted);
      text-align: right;
      font-size: 12px;
    }
    strong.healthy {
      color: var(--positive);
    }
    strong.unavailable {
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: 6px;
      padding: 3px 6px;
    }
    .last-checked {
      font-size: 12px;
    }
  `,
})
export class ServiceHealthPanel {
  readonly overview = signal<ServiceHealthOverview | null>(null);
  readonly loading = signal(false);
  readonly error = signal(false);
  readonly checkedAt = signal('');
  private readonly api = inject(StatusApi);
  private readonly destroy = inject(DestroyRef);
  constructor() {
    this.refresh();
  }
  label(status: string): string {
    return status === 'healthy'
      ? 'Healthy'
      : status === 'unavailable'
        ? 'Unavailable'
        : status === 'not-implemented'
          ? 'Not implemented'
          : 'Unknown';
  }
  refresh() {
    if (this.loading()) return;
    this.overview.set(null);
    this.error.set(false);
    this.loading.set(true);
    this.api
      .getServices()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe({
        next: (overview) => {
          this.overview.set(overview);
          this.checkedAt.set(new Date(overview.checkedAt).toLocaleTimeString());
          this.loading.set(false);
        },
        error: () => {
          this.error.set(true);
          this.loading.set(false);
        },
      });
  }
}
