import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;
type Country = 'ALB' | 'BEL' | 'DEU' | 'ESP' | 'FRA' | 'ITA' | 'NLD' | 'PRT';
type Trip = {
  place: Localized;
  month: string;
  endMonth?: string;
  country: Country;
  area: readonly [lon: number, lat: number];
};

const label = (fr: string, en = fr): Localized => ({ fr, en });

// Repères schématiques de villes/régions (aucun itinéraire ni position personnelle).
export const trips: readonly Trip[] = [
  { place: label('Italie (Rome et Ischia)', 'Italy (Rome and Ischia)'), month: '2026-09', country: 'ITA', area: [13, 41.5] },
  { place: label('Loiret'), month: '2026-07', country: 'FRA', area: [2.4, 47.8] },
  { place: label('La Plagne'), month: '2026-01', country: 'FRA', area: [6.7, 45.5] },
  { place: label('Marbella'), month: '2025-11', country: 'ESP', area: [-4.9, 36.5] },
  { place: label('Albanie', 'Albania'), month: '2025-09', country: 'ALB', area: [20, 41.2] },
  { place: label('Dordogne et Lot', 'Dordogne and Lot'), month: '2024-08', country: 'FRA', area: [1.3, 44.8] },
  { place: label('La Rochelle'), month: '2023-12', country: 'FRA', area: [-1.2, 46.2] },
  { place: label('Bretagne', 'Brittany'), month: '2023-10', country: 'FRA', area: [-3, 48.2] },
  { place: label('Portugal (Lisbonne et Sintra)', 'Portugal (Lisbon and Sintra)'), month: '2023-08', country: 'PRT', area: [-9.1, 38.8] },
  { place: label('Toulon'), month: '2023-08', country: 'FRA', area: [5.9, 43.1] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [9.6, 53.6] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [10.4, 53.6] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2023-03', country: 'BEL', area: [4, 51.1] },
  { place: label('Annecy'), month: '2023-02', country: 'FRA', area: [6, 46] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2022-10', country: 'BEL', area: [5.2, 51.1] },
  { place: label('Bretagne', 'Brittany'), month: '2022-09', country: 'FRA', area: [-3.8, 48.2] },
  { place: label('Dour'), month: '2022-07', country: 'BEL', area: [3.8, 50.3] },
  { place: label('Belgique', 'Belgium'), month: '2022-07', country: 'BEL', area: [4.8, 50.5] },
  { place: label('Pays-Bas', 'Netherlands'), month: '2022-05', country: 'NLD', area: [5.5, 52.3] },
  { place: label('Strasbourg'), month: '2021-12', country: 'FRA', area: [7.7, 48.6] },
  { place: label('Venise', 'Venice'), month: '2020-08', endMonth: '2020-09', country: 'ITA', area: [12.3, 45.4] },
  { place: label('France'), month: '2020-07', country: 'FRA', area: [2.2, 46.5] },
];

type Photo = { file: string; alt: Localized; width: number; height: number };
const photo = (file: string, alt: Localized, portrait = false): Photo => ({
  file, alt, width: portrait ? 450 : 600, height: portrait ? 600 : 450,
});

export const travelCards = [
  {
    title: label('Italie 2026', 'Italy 2026'),
    photos: [
      photo('clarisse-moi-rome', label('Deux personnes devant le Colisée', 'Two people in front of the Colosseum')),
      photo('italie-forio', label('Scooter vert dans une rue de Forio', 'Green scooter on a street in Forio'), true),
      photo('italie-plage-ischia', label('Coucher de soleil sur la mer à Ischia', 'Sunset over the sea in Ischia'), true),
    ],
  },
  {
    title: label('Portugal 2023'),
    photos: [
      photo('lisbonne', label('Toits de Lisbonne avec le Tage à l’horizon', 'Lisbon rooftops with the Tagus on the horizon')),
      photo('moi-clarisse-lisbonne', label('Deux personnes sur un belvédère à Lisbonne', 'Two people at a viewpoint in Lisbon')),
      photo('sintra', label('Collines boisées de Sintra vues depuis des rochers', 'Wooded hills of Sintra seen from a rocky viewpoint'), true),
      photo('moi-sintra-pp', label('Portrait de profil dans la verdure à Sintra', 'Side profile portrait among greenery in Sintra'), true),
    ],
  },
  { title: label('Albanie 2025', 'Albania 2025'), photos: [photo('van-albanie', label('Van turquoise au pied des montagnes albanaises', 'Turquoise van below the Albanian mountains'), true)] },
  { title: label('Bretagne', 'Brittany'), photos: [photo('bretagne-paysage', label('Crique aux eaux turquoise en Bretagne', 'Turquoise cove in Brittany'))] },
  { title: label('Venise 2020', 'Venice 2020'), photos: [photo('venise', label('Gondoles amarrées à Venise', 'Gondolas moored in Venice'))] },
  { title: label('Hambourg — Iron Man (en supporter)', 'Hamburg — Iron Man (as a supporter)') },
  { title: label('Marbella — Half Iron Man (en supporter)', 'Marbella — Half Iron Man (as a supporter)') },
];
