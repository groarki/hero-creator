export type HeroClass = 'Wojownik' | 'Paladyn' | 'Czarodziej';

export type Stats = {
  siła: number;
  wytrzymałość: number;
  zwinność: number;
  magia: number;
};

export type StatKey = keyof Stats;

export const TOTAL_POINTS = 10;

export const HERO_CLASSES: HeroClass[] = ['Wojownik', 'Paladyn', 'Czarodziej'];

export const STAT_KEYS: StatKey[] = ['siła', 'wytrzymałość', 'zwinność', 'magia'];

export const BASE_STATS: Record<HeroClass, Stats> = {
  Wojownik: { siła: 3, wytrzymałość: 4, zwinność: 2, magia: 1 },
  Paladyn: { siła: 3, wytrzymałość: 3, zwinność: 1, magia: 3 },
  Czarodziej: { siła: 1, wytrzymałość: 2, zwinność: 2, magia: 5 },
};

export const EMPTY_STATS: Stats = { siła: 0, wytrzymałość: 0, zwinność: 0, magia: 0 };

export function sumStats(stats: Stats): number {
  return STAT_KEYS.reduce((sum, key) => sum + stats[key], 0);
}

export function addStats(a: Stats, b: Stats): Stats {
  return {
    siła: a.siła + b.siła,
    wytrzymałość: a.wytrzymałość + b.wytrzymałość,
    zwinność: a.zwinność + b.zwinność,
    magia: a.magia + b.magia,
  };
}
