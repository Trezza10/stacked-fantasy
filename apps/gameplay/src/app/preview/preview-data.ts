// Isolated presentation fixtures. Never used by an API, scoring or inventory service.
export interface PreviewPlayer {
  id: string;
  name: string;
  team: string;
  position: string;
  slot: string;
  projection: string;
  points: string;
  crop: string;
  active: string[];
}
export const STARTERS: PreviewPlayer[] = [
  {
    id: 'hurts',
    name: 'Jalen Hurts',
    team: 'PHI',
    position: 'QB',
    slot: 'QB',
    projection: '24.6',
    points: '32.1',
    crop: '132 552 140 142',
    active: ['Hot Hand'],
  },
  {
    id: 'barkley',
    name: 'Saquon Barkley',
    team: 'PHI',
    position: 'RB',
    slot: 'RB',
    projection: '19.8',
    points: '24.8',
    crop: '132 735 140 142',
    active: ['Shield', 'Workhorse'],
  },
  {
    id: 'cook',
    name: 'James Cook',
    team: 'BUF',
    position: 'RB',
    slot: 'RB',
    projection: '17.1',
    points: '16.9',
    crop: '132 900 140 130',
    active: [],
  },
  {
    id: 'jefferson',
    name: 'Justin Jefferson',
    team: 'MIN',
    position: 'WR',
    slot: 'WR',
    projection: '18.9',
    points: '21.6',
    crop: '132 1047 140 140',
    active: ['Route Technician'],
  },
  {
    id: 'brown',
    name: 'Amon-Ra St. Brown',
    team: 'DET',
    position: 'WR',
    slot: 'WR',
    projection: '16.4',
    points: '18.3',
    crop: '132 1195 140 130',
    active: [],
  },
  {
    id: 'bowers',
    name: 'Brock Bowers',
    team: 'LV',
    position: 'TE',
    slot: 'TE',
    projection: '13.7',
    points: '11.0',
    crop: '132 1332 140 130',
    active: [],
  },
  {
    id: 'mclaurin',
    name: 'Terry McLaurin',
    team: 'WAS',
    position: 'WR',
    slot: 'FLEX',
    projection: '12.3',
    points: '3.7',
    crop: '132 1475 140 130',
    active: ['Target Boost'],
  },
];
STARTERS.push(
  {
    id: 'elliott',
    name: 'Jake Elliott',
    team: 'PHI',
    position: 'K',
    slot: 'K',
    projection: '6.5',
    points: '0.0',
    crop: '',
    active: [],
  },
  {
    id: 'eagles',
    name: 'Philadelphia',
    team: 'PHI',
    position: 'D/ST',
    slot: 'D/ST',
    projection: '5.4',
    points: '0.0',
    crop: '',
    active: [],
  },
);
export const RIVALS: PreviewPlayer[] = [
  {
    id: 'jackson',
    name: 'Lamar Jackson',
    team: 'BAL',
    position: 'QB',
    slot: 'QB',
    projection: '23.1',
    points: '29.3',
    crop: '',
    active: [],
  },
  {
    id: 'mixon',
    name: 'Joe Mixon',
    team: 'HOU',
    position: 'RB',
    slot: 'RB',
    projection: '18.1',
    points: '22.0',
    crop: '',
    active: [],
  },
  {
    id: 'lamb',
    name: 'CeeDee Lamb',
    team: 'DAL',
    position: 'WR',
    slot: 'WR',
    projection: '19.5',
    points: '23.6',
    crop: '',
    active: [],
  },
  {
    id: 'kelce',
    name: 'Travis Kelce',
    team: 'KC',
    position: 'TE',
    slot: 'TE',
    projection: '13.8',
    points: '12.4',
    crop: '',
    active: [],
  },
  {
    id: 'williams',
    name: 'Kyren Williams',
    team: 'LAR',
    position: 'RB',
    slot: 'RB',
    projection: '20.1',
    points: '17.6',
    crop: '',
    active: [],
  },
  {
    id: 'nabers',
    name: 'Malik Nabers',
    team: 'NYG',
    position: 'WR',
    slot: 'WR',
    projection: '18.3',
    points: '14.7',
    crop: '',
    active: [],
  },
  {
    id: 'higgins',
    name: 'Tee Higgins',
    team: 'CIN',
    position: 'WR',
    slot: 'FLEX',
    projection: '15.1',
    points: '0.0',
    crop: '',
    active: [],
  },
  {
    id: 'rival-k',
    name: 'Sample Kicker',
    team: 'MR',
    position: 'K',
    slot: 'K',
    projection: '6.6',
    points: '0.0',
    crop: '',
    active: [],
  },
  {
    id: 'rival-dst',
    name: 'Sample Defense',
    team: 'MR',
    position: 'D/ST',
    slot: 'D/ST',
    projection: '6.3',
    points: '0.0',
    crop: '',
    active: [],
  },
];
export const BENCH: PreviewPlayer[] = [
  {
    id: 'love',
    name: 'Jordan Love',
    team: 'GB',
    position: 'QB',
    slot: 'BN',
    projection: '20.4',
    points: '22.6',
    crop: '',
    active: [],
  },
  {
    id: 'spears',
    name: 'Tyjae Spears',
    team: 'TEN',
    position: 'RB',
    slot: 'BN',
    projection: '14.7',
    points: '11.2',
    crop: '',
    active: [],
  },
];
export interface PreviewCard {
  id: string;
  name: string;
  category: string;
  icon: string;
  art: string;
  effect: string;
  detail: string;
}
export const CARDS: PreviewCard[] = [
  {
    id: 'hot',
    name: 'Hot Hand',
    category: 'Boosts',
    icon: 'bolt',
    art: 'hot',
    effect: '+25% fantasy points, up to +6',
    detail:
      'A little momentum goes a long way. Boost an eligible starter’s future positive base points this round.',
  },
  {
    id: 'workhorse',
    name: 'Workhorse',
    category: 'Upgrades',
    icon: 'chart',
    art: 'upgrade',
    effect: '+1 point at 20 touches',
    detail:
      'Built for the long game. A positive permanent ability with a once-per-round touch milestone.',
  },
  {
    id: 'lockdown',
    name: 'Lockdown',
    category: 'Sabotage',
    icon: 'shield',
    art: 'sabotage',
    effect: '−25% rival points, up to −5',
    detail:
      'Make every yard count. Temporarily reduce an eligible rival starter’s future positive base points.',
  },
  {
    id: 'shield',
    name: 'Shield',
    category: 'Defense',
    icon: 'shield',
    art: 'upgrade',
    effect: 'Block the next incoming sabotage',
    detail: 'Protect your playmaker. A proactive, single-use defense for one eligible starter.',
  },
  {
    id: 'target',
    name: 'Target Boost',
    category: 'Boosts',
    icon: 'bolt',
    art: 'hot',
    effect: '+0.5 per reception, up to +4',
    detail: 'Feed your favorite receiver. A weekly boost for future receptions after activation.',
  },
];
export const STANDINGS = [
  { name: 'Gridiron Kings', mark: 'GK', record: '5–2', points: '1,012.4' },
  { name: 'Lakeshore Legends', mark: 'LL', record: '5–2', points: '1,005.1' },
  { name: 'River City Bolts', mark: 'RC', record: '4–3', points: '996.8' },
  { name: 'Maplewood Rams', mark: 'MR', record: '4–3', points: '973.5' },
  { name: 'Sunday Society', mark: 'SS', record: '3–4', points: '940.2' },
  { name: 'End Zone Club', mark: 'EZ', record: '2–5', points: '911.0' },
];
