import { Injectable } from '@angular/core';
import { from, map } from 'rxjs';
import createClient from 'openapi-fetch';
import type { paths } from './schema';
export type ServiceStatus =
  paths['/api/ui/status']['get']['responses'][200]['content']['application/json'];
@Injectable({ providedIn: 'root' })
export class StatusApi {
  private readonly client = createClient<paths>({ baseUrl: location.origin });
  getStatus() {
    return from(this.client.GET('/api/ui/status')).pipe(
      map(({ data, error }) => {
        if (error || !data) throw new Error('Gateway unavailable');
        return data;
      }),
    );
  }
}
