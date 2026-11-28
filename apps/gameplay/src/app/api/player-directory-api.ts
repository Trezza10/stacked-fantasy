import { Injectable } from '@angular/core';
import createClient from 'openapi-fetch';
import type { paths } from './schema';

export type DirectoryScreen =
  paths['/api/ui/players']['get']['responses'][200]['content']['application/json'];
@Injectable({ providedIn: 'root' })
export class PlayerDirectoryApi {
  private readonly client = createClient<paths>({ baseUrl: location.origin });
  async get(
    universeId: string | undefined,
    asOf: string | undefined,
    signal: AbortSignal,
  ): Promise<DirectoryScreen> {
    const { data, error } = await this.client.GET('/api/ui/players', {
      params: { query: { universeId, asOf } },
      signal,
    });
    if (error || !data) throw new Error('Player directory unavailable');
    return data;
  }
}
