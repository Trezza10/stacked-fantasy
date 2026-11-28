import { Injectable, signal } from '@angular/core';
import { BENCH, STARTERS, RIVALS, PreviewPlayer } from '../preview/preview-data';

export type Availability = 'Rostered' | 'Free agent' | 'Waivers' | 'Unknown';
export interface HubPlayer extends PreviewPlayer {
  availability: Availability;
  source: 'preview' | 'directory';
  watchKey: string;
}
export interface AcquisitionDraft {
  id: string;
  playerId: string;
  name: string;
  action: 'Add' | 'Claim';
  drop: string;
  bid: number | null;
}
const available: Array<[string, string, string, string, string, Availability]> = [
  ['purdy', 'Brock Purdy', 'SF', 'QB', '20.1', 'Free agent'],
  ['charbonnet', 'Zach Charbonnet', 'SEA', 'RB', '13.4', 'Waivers'],
  ['downs', 'Josh Downs', 'IND', 'WR', '12.8', 'Free agent'],
  ['kincaid', 'Dalton Kincaid', 'BUF', 'TE', '11.6', 'Waivers'],
  ['warren', 'Jaylen Warren', 'PIT', 'RB', '10.9', 'Free agent'],
  ['ferguson', 'Jake Ferguson', 'DAL', 'TE', '10.2', 'Free agent'],
  ['shaheed', 'Rashid Shaheed', 'NO', 'WR', '9.8', 'Waivers'],
  ['odunze', 'Rome Odunze', 'CHI', 'WR', '9.2', 'Free agent'],
];
// One isolated sample league. Availability never comes from or writes to the real directory.
export const LEAGUE_POOL: HubPlayer[] = [
  ...[...STARTERS, ...BENCH, ...RIVALS].map((p) => ({
    ...p,
    availability: 'Rostered' as const,
    source: 'preview' as const,
    watchKey: `stadium-demo-v1:${p.id}`,
  })),
  ...available.map(([id, name, team, position, projection, availability]) => ({
    id,
    name,
    team,
    position,
    slot: position,
    projection,
    points: '—',
    crop: '',
    active: [],
    availability,
    source: 'preview' as const,
    watchKey: `stadium-demo-v1:${id}`,
  })),
];
@Injectable({ providedIn: 'root' })
export class PlayerPreviewState {
  readonly watched = signal<string[]>(this.restoreWatchlist());
  readonly drafts = signal<AcquisitionDraft[]>([]);
  isWatched(key: string): boolean {
    return this.watched().includes(key);
  }
  toggleWatch(key: string) {
    this.watched.update((keys) =>
      keys.includes(key) ? keys.filter((k) => k !== key) : [...keys, key],
    );
    try {
      localStorage.setItem('stacked-player-watchlist-v1', JSON.stringify(this.watched()));
    } catch {
      /* In-memory watchlist remains usable. */
    }
  }
  saveDraft(draft: Omit<AcquisitionDraft, 'id'>) {
    this.drafts.update((items) => [...items, { ...draft, id: crypto.randomUUID() }]);
  }
  removeDraft(id: string) {
    this.drafts.update((items) => items.filter((d) => d.id !== id));
  }
  moveDraft(id: string, direction: number) {
    this.drafts.update((items) => {
      const copy = [...items];
      const index = copy.findIndex((d) => d.id === id);
      const target = index + direction;
      if (index >= 0 && target >= 0 && target < copy.length)
        [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  }
  private restoreWatchlist(): string[] {
    try {
      const data: unknown = JSON.parse(localStorage.getItem('stacked-player-watchlist-v1') || '[]');
      return Array.isArray(data)
        ? data.filter((key): key is string => typeof key === 'string').slice(0, 500)
        : [];
    } catch {
      return [];
    }
  }
}
