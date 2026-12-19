import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;
type Country = 'ALB' | 'BEL' | 'DEU' | 'ESP' | 'FRA' | 'ITA' | 'NLD' | 'PRT';
type Photo = { file: string; alt: Localized; width: number; height: number };
type Trip = {
  place: Localized;
  month: string;
  endMonth?: string;
  country: Country;
  area: readonly [lon: number, lat: number];
  photos?: readonly Photo[];
};

const label = (fr: string, en = fr): Localized => ({ fr, en });
const photo = (file: string, alt: Localized, portrait = false): Photo => ({
  file, alt, width: portrait ? 450 : 600, height: portrait ? 600 : 450,
});

// Photos déjà importées (public/media/photos), rattachées à leur lieu.
const rome = photo('clarisse-moi-rome', label('Deux personnes devant le Colisée', 'Two people in front of the Colosseum'));
const forio = photo('italie-forio', label('Scooter vert dans une rue de Forio', 'Green scooter on a street in Forio'), true);
const ischia = photo('italie-plage-ischia', label('Coucher de soleil sur la mer à Ischia', 'Sunset over the sea in Ischia'), true);
const lisbonne = photo('lisbonne', label('Toits de Lisbonne avec le Tage à l’horizon', 'Lisbon rooftops with the Tagus on the horizon'));
const lisbonneDuo = photo('moi-clarisse-lisbonne', label('Deux personnes sur un belvédère à Lisbonne', 'Two people at a viewpoint in Lisbon'));
const sintra = photo('sintra', label('Collines boisées de Sintra vues depuis des rochers', 'Wooded hills of Sintra seen from a rocky viewpoint'), true);
const sintraPortrait = photo('moi-sintra-pp', label('Portrait de profil dans la verdure à Sintra', 'Side profile portrait among greenery in Sintra'), true);
const albanie = photo('van-albanie', label('Van turquoise au pied des montagnes albanaises', 'Turquoise van below the Albanian mountains'), true);
const bretagne = photo('bretagne-paysage', label('Crique aux eaux turquoise en Bretagne', 'Turquoise cove in Brittany'));
const venise = photo('venise', label('Gondoles amarrées à Venise', 'Gondolas moored in Venice'));
const snowboard = photo('snowboard', label('Romain assis dans la neige avec son snowboard', 'Romain sitting in the snow with his snowboard'), true);
const dour = photo('dour-festival-paysage', label('Coucher de soleil sur le site du festival de Dour', 'Sunset over the Dour festival grounds'));
const rampageIndoor = photo('rampage-indoor', label('Scène rouge et foule à Rampage', 'Red stage and crowd at Rampage'));
const rampagePaysage = photo('rampage-festival-paysage', label('Site du festival Rampage avec une éolienne', 'Rampage festival grounds with a wind turbine'), true);
const rampageScene = photo('rampage-festival-belgique-scene-vide', label('Scène rouge du festival Rampage en Belgique', 'Red stage of the Rampage festival in Belgium'), true);

// Repères schématiques de villes/régions (aucun itinéraire ni position personnelle).
export const trips: readonly Trip[] = [
  { place: label('Italie (Rome et Ischia)', 'Italy (Rome and Ischia)'), month: '2026-09', country: 'ITA', area: [13, 41.5], photos: [rome, forio, ischia] },
  { place: label('Loiret'), month: '2026-07', country: 'FRA', area: [2.4, 47.8] },
  { place: label('La Plagne'), month: '2026-01', country: 'FRA', area: [6.7, 45.5], photos: [snowboard] },
  { place: label('Marbella'), month: '2025-11', country: 'ESP', area: [-4.9, 36.5] },
  { place: label('Albanie', 'Albania'), month: '2025-09', country: 'ALB', area: [20, 41.2], photos: [albanie] },
  { place: label('Dordogne et Lot', 'Dordogne and Lot'), month: '2024-08', country: 'FRA', area: [1.3, 44.8] },
  { place: label('La Rochelle'), month: '2023-12', country: 'FRA', area: [-1.2, 46.2] },
  { place: label('Bretagne', 'Brittany'), month: '2023-10', country: 'FRA', area: [-3, 48.2], photos: [bretagne] },
  { place: label('Portugal (Lisbonne et Sintra)', 'Portugal (Lisbon and Sintra)'), month: '2023-08', country: 'PRT', area: [-9.1, 38.8], photos: [lisbonne, lisbonneDuo, sintra, sintraPortrait] },
  { place: label('Toulon'), month: '2023-08', country: 'FRA', area: [5.9, 43.1] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [9.6, 53.6] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [10.4, 53.6] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2023-03', country: 'BEL', area: [4, 51.1], photos: [rampagePaysage, rampageScene] },
  { place: label('Annecy'), month: '2023-02', country: 'FRA', area: [6, 46] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2022-10', country: 'BEL', area: [5.2, 51.1], photos: [rampageIndoor] },
  { place: label('Bretagne', 'Brittany'), month: '2022-09', country: 'FRA', area: [-3.8, 48.2] },
  { place: label('Dour'), month: '2022-07', country: 'BEL', area: [3.8, 50.3], photos: [dour] },
  { place: label('Belgique', 'Belgium'), month: '2022-07', country: 'BEL', area: [4.8, 50.5] },
  { place: label('Pays-Bas', 'Netherlands'), month: '2022-05', country: 'NLD', area: [5.5, 52.3] },
  { place: label('Strasbourg'), month: '2021-12', country: 'FRA', area: [7.7, 48.6] },
  { place: label('Venise', 'Venice'), month: '2020-08', endMonth: '2020-09', country: 'ITA', area: [12.3, 45.4], photos: [venise] },
  { place: label('France'), month: '2020-07', country: 'FRA', area: [2.2, 46.5] },
];
