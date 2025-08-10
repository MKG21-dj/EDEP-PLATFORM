export const TRAITS: string[] = [
  'Empati',
  'Sadakat',
  'Duygusallık',
  'Dominantlık',
  'İletişim',
  'Sabır',
  'Kontrolcülük',
  'Özveri',
];

export const RELATION_RESULTS: string[] = [
  'Sağlıklı',
  'Uyumsuz',
  'Gerilimli',
  'Orta',
  'Uzak',
  'Yoğun',
  'Dengesiz',
];

export function getRandomInt(maxExclusive: number): number {
  return Math.floor(Math.random() * maxExclusive);
}

export function pickRandom<T>(arr: T[]): T {
  return arr[getRandomInt(arr.length)];
}


