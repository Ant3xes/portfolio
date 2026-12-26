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

// Photos retenues (retours 4), choisies dans la photothèque de Romain ; UUID dans la PR #54.
const laPlagne1 = photo('la-plagne-1', label('Sommets enneigés sous un ciel nuageux à La Plagne', 'Snow-capped peaks under a cloudy sky at La Plagne'), true);
const laPlagne2 = photo('la-plagne-2', label('Crêtes enneigées vues depuis les pistes de La Plagne', 'Snowy ridges seen from the slopes of La Plagne'), true);
const marbella2 = photo('marbella-2', label('Piscine et villa blanche à Marbella', 'Swimming pool and white villa in Marbella'), true);
const marbella3 = photo('marbella-3', label('Portrait devant une villa blanche à arcades à Marbella', 'Portrait in front of a white arcaded villa in Marbella'), true);
const albanie1 = photo('albanie-1', label('Plage et baie sous un ciel bleu sur la côte albanaise', 'Beach and bay under a blue sky on the Albanian coast'), true);
const albanie2 = photo('albanie-2', label('Sommets rocheux des Alpes albanaises', 'Rocky peaks of the Albanian Alps'), true);
const dordogneLot1 = photo('dordogne-lot-1', label('Portrait devant un pont de pierre au-dessus de la rivière', 'Portrait in front of a stone bridge over the river'), true);
const dordogneLot2 = photo('dordogne-lot-2', label('Selfie à deux au-dessus d’une vallée', 'Selfie of the two of us above a valley'));
const dordogneLot3 = photo('dordogne-lot-3', label('Falaise et rivière au coucher du soleil', 'Cliff and river at sunset'), true);
const laRochelle1 = photo('la-rochelle-1', label('Esplanade et ciel changeant à La Rochelle', 'Esplanade under a shifting sky in La Rochelle'), true);
const laRochelle2 = photo('la-rochelle-2', label('Statue sur une place de La Rochelle', 'Statue on a square in La Rochelle'), true);
const bretagneCote1 = photo('bretagne-cote-1', label('Plage de sable et côte rocheuse en Bretagne', 'Sandy beach and rocky coast in Brittany'));
const bretagneCote2 = photo('bretagne-cote-2', label('Sentier côtier vers une maison blanche en Bretagne', 'Coastal path to a white house in Brittany'), true);
const toulon1 = photo('toulon-1', label('Soleil couchant sur la mer à Toulon', 'Setting sun over the sea in Toulon'), true);
const toulon2 = photo('toulon-2', label('Ruelle ensoleillée du centre de Toulon', 'Sunlit alley in central Toulon'), true);
const hambourgAlster1 = photo('hambourg-alster-1', label('Arcades au bord de l’Alster à Hambourg', 'Arcades along the Alster in Hamburg'), true);
const hambourgAlster2 = photo('hambourg-alster-2', label('Portrait devant l’hôtel de ville de Hambourg', 'Portrait in front of Hamburg city hall'), true);
const hambourgParc1 = photo('hambourg-parc-1', label('Portrait devant un ruisseau dans un parc de Hambourg', 'Portrait by a stream in a Hamburg park'), true);
const hambourgParc2 = photo('hambourg-parc-2', label('Selfie à deux au bord de l’eau à Hambourg', 'Selfie of the two of us by the water in Hamburg'));
const annecy1 = photo('annecy-1', label('Lac d’Annecy et montagnes enneigées', 'Lake Annecy and snowy mountains'));
const annecy2 = photo('annecy-2', label('Prairie et sommets au-dessus du lac d’Annecy', 'Meadow and peaks above Lake Annecy'));
const bretagneDunes1 = photo('bretagne-dunes-1', label('Chemin de sable dans les dunes menant à la mer', 'Sandy path through the dunes to the sea'), true);
const bretagneDunes2 = photo('bretagne-dunes-2', label('Herbes des dunes sous un soleil éclatant', 'Dune grass under a bright sun'), true);
const dourNuit1 = photo('dour-nuit-1', label('Début de soirée sur le site du festival de Dour', 'Early evening on the Dour festival grounds'));
const dourNuit2 = photo('dour-nuit-2', label('Allée éclairée du festival de Dour à la nuit tombée', 'Lit walkway at the Dour festival at nightfall'));
const belgique1 = photo('belgique-1', label('Chapiteaux au coucher du soleil sur un festival en Belgique', 'Tents at sunset at a festival in Belgium'));
const belgique2 = photo('belgique-2', label('Scène sous chapiteau avec lasers rouges en Belgique', 'Stage under a marquee with red lasers in Belgium'));
const paysBas1 = photo('pays-bas-1', label('Canal bordé d’arbres à Amsterdam', 'Tree-lined canal in Amsterdam'), true);
const paysBas2 = photo('pays-bas-2', label('Gare centrale d’Amsterdam', 'Amsterdam Central Station'));
const paysBas3 = photo('pays-bas-3', label('Le Rijksmuseum à Amsterdam', 'The Rijksmuseum in Amsterdam'));
const strasbourg1 = photo('strasbourg-1', label('Cathédrale de Strasbourg dorée par le soleil couchant', 'Strasbourg Cathedral gilded by the setting sun'), true);
const strasbourg2 = photo('strasbourg-2', label('Cathédrale de Strasbourg se détachant sur le ciel', 'Strasbourg Cathedral against the sky'), true);
const strasbourg3 = photo('strasbourg-3', label('À deux devant le grand sapin de Noël de Strasbourg', 'The two of us in front of the big Christmas tree in Strasbourg'));
const veniseVue1 = photo('venise-vue-1', label('Dômes de la basilique Saint-Marc vus d’en haut', 'Domes of St Mark’s Basilica seen from above'));
const veniseVue2 = photo('venise-vue-2', label('Façade gothique de la Ca’ d’Oro sur le Grand Canal', 'Gothic façade of the Ca’ d’Oro on the Grand Canal'));
const france20201 = photo('france-2020-1', label('Vagues sur la plage', 'Waves on the beach'), true);

// Retours 5 : complément jusqu’à 5 photos par voyage ; UUID dans la PR.
const italie1 = photo('italie-1', label('Selfie à deux au-dessus de la côte italienne', 'Selfie of the two of us above the Italian coast'));
const italie2 = photo('italie-2', label('Vue sur Ischia et la mer depuis un sommet', 'View of Ischia and the sea from a summit'), true);
const laPlagne3 = photo('la-plagne-3', label('Selfie à deux sur un télésiège à La Plagne', 'Selfie of the two of us on a chairlift at La Plagne'));
const laPlagne4 = photo('la-plagne-4', label('Panorama des pistes et des sommets à La Plagne', 'Panorama of the slopes and peaks at La Plagne'));
const marbella4 = photo('marbella-4', label('Jardin et piscine sous un parasol à Marbella', 'Garden and pool seen from under a parasol in Marbella'), true);
const marbella5 = photo('marbella-5', label('Selfie à deux sous une ombrelle orange à Marbella', 'Selfie of the two of us under an orange parasol in Marbella'), true);
const marbella6 = photo('marbella-6', label('Grand escalier et lustre d’une villa à Marbella', 'Grand staircase and chandelier in a Marbella villa'), true);
const albanie3 = photo('albanie-3', label('Les bras levés face aux montagnes albanaises', 'Arms raised facing the Albanian mountains'), true);
const albanie4 = photo('albanie-4', label('Maisons blanches à flanc de colline à Berat', 'White houses on the hillside in Berat'), true);
const dordogneLot4 = photo('dordogne-lot-4', label('Village de Rocamadour accroché à la falaise', 'The village of Rocamadour clinging to the cliff'), true);
const dordogneLot5 = photo('dordogne-lot-5', label('En kayak sur la rivière', 'Kayaking on the river'), true);
const laRochelle3 = photo('la-rochelle-3', label('Bassin et tours du port de La Rochelle', 'Basin and harbour towers in La Rochelle'), true);
const laRochelle4 = photo('la-rochelle-4', label('Rue pavée illuminée le soir à La Rochelle', 'Cobbled street lit up at night in La Rochelle'), true);
const laRochelle5 = photo('la-rochelle-5', label('Esplanade mouillée sous les nuages à La Rochelle', 'Wet esplanade under the clouds in La Rochelle'), true);
const bretagneCote3 = photo('bretagne-cote-3', label('Romain sur la côte bretonne', 'Romain on the Brittany coast'), true);
const bretagneCote4 = photo('bretagne-cote-4', label('Chemin dans une forêt de Bretagne', 'Path through a forest in Brittany'), true);
const portugalBelem = photo('portugal-belem', label('La tour de Belém au bord du Tage', 'Belém Tower on the Tagus'));
const toulon3 = photo('toulon-3', label('Plage de sable et mer à Toulon', 'Sandy beach and sea in Toulon'), true);
const toulon4 = photo('toulon-4', label('Rue de Toulon décorée de guirlandes colorées', 'Toulon street hung with colourful decorations'), true);
const toulon5 = photo('toulon-5', label('Sentier du littoral entre rochers et pins', 'Coastal trail between rocks and pines'), true);
const hambourgAlster3 = photo('hambourg-alster-3', label('Canal entre les entrepôts de brique de Hambourg', 'Canal between Hamburg’s brick warehouses'), true);
const hambourgAlster4 = photo('hambourg-alster-4', label('Clocher de l’église Saint-Michel à Hambourg', 'Tower of St Michael’s Church in Hamburg'), true);
const hambourgAlster5 = photo('hambourg-alster-5', label('Fontaine dans un parc de Hambourg en fin de journée', 'Fountain in a Hamburg park late in the day'), true);
const hambourgParc3 = photo('hambourg-parc-3', label('Étang bordé d’arbres à Hambourg', 'Tree-lined pond in Hamburg'));
const hambourgParc4 = photo('hambourg-parc-4', label('Selfie à deux dans un jardin de Hambourg', 'Selfie of the two of us in a Hamburg garden'));
const hambourgParc5 = photo('hambourg-parc-5', label('À deux sous une arche de verdure à Hambourg', 'The two of us under a leafy arch in Hamburg'), true);
const annecy3 = photo('annecy-3', label('Le lac d’Annecy vu des hauteurs', 'Lake Annecy seen from above'));
const annecy4 = photo('annecy-4', label('À deux sur un pont au bord du lac d’Annecy', 'The two of us on a bridge by Lake Annecy'));
const annecy5 = photo('annecy-5', label('Pistes enneigées et massifs au-dessus d’Annecy', 'Snowy slopes and mountain ranges above Annecy'));
const rampage20223 = photo('rampage-2022-3', label('La cathédrale d’Anvers sur la Groenplaats', 'Antwerp Cathedral on the Groenplaats'), true);
const rampage20224 = photo('rampage-2022-4', label('Verrière de la gare centrale d’Anvers', 'Glass roof of Antwerp Central Station'), true);
const rampage20225 = photo('rampage-2022-5', label('Scène aux lasers bleus à Rampage', 'Stage with blue lasers at Rampage'));
const rampage20226 = photo('rampage-2022-6', label('Salle et faisceaux de lumière à Rampage', 'Arena and light beams at Rampage'), true);
const bretagneDunes3 = photo('bretagne-dunes-3', label('Sentier entre les herbes menant à la plage', 'Path through the grass leading to the beach'), true);
const dourNuit3 = photo('dour-nuit-3', label('Coucher de soleil et éoliennes au festival de Dour', 'Sunset and wind turbines at the Dour festival'));
const dourNuit4 = photo('dour-nuit-4', label('Scène aux faisceaux rouges à Dour', 'Stage with red light beams at Dour'), true);
const paysBas4 = photo('pays-bas-4', label('Canal et immeubles modernes à Amsterdam', 'Canal and modern buildings in Amsterdam'));
const paysBas5 = photo('pays-bas-5', label('Ruelle pavée aux façades de brique à Amsterdam', 'Cobbled lane with brick façades in Amsterdam'), true);
const strasbourg4 = photo('strasbourg-4', label('Les quais de l’Ill sous le soleil d’hiver', 'The banks of the Ill in the winter sun'));
const strasbourg5 = photo('strasbourg-5', label('Les Ponts Couverts de Strasbourg la nuit', 'The Ponts Couverts of Strasbourg at night'));
const veniseVue3 = photo('venise-vue-3', label('Toits de Venise et lagune au soleil couchant', 'Venice rooftops and lagoon at sunset'));
const veniseVue4 = photo('venise-vue-4', label('À deux devant les maisons colorées de Burano', 'The two of us in front of the colourful houses of Burano'));
const france20202 = photo('france-2020-2', label('Lune sur la mer vue depuis la plage', 'Moon over the sea seen from the beach'), true);
const france20204 = photo('france-2020-4', label('Cime des arbres sous les nuages', 'Treetops under the clouds'), true);

// Repères schématiques de villes/régions (aucun itinéraire ni position personnelle).
export const trips: readonly Trip[] = [
  { place: label('Italie (Rome et Ischia)', 'Italy (Rome and Ischia)'), month: '2026-09', country: 'ITA', area: [13, 41.5], photos: [rome, forio, ischia, italie1, italie2] },
  { place: label('Loiret'), month: '2026-07', country: 'FRA', area: [2.4, 47.8] },
  { place: label('La Plagne'), month: '2026-01', country: 'FRA', area: [6.7, 45.5], photos: [snowboard, laPlagne1, laPlagne2, laPlagne3, laPlagne4] },
  { place: label('Marbella'), month: '2025-11', country: 'ESP', area: [-4.9, 36.5], photos: [marbella2, marbella3, marbella4, marbella5, marbella6] },
  { place: label('Albanie', 'Albania'), month: '2025-09', country: 'ALB', area: [20, 41.2], photos: [albanie, albanie1, albanie2, albanie3, albanie4] },
  { place: label('Dordogne et Lot', 'Dordogne and Lot'), month: '2024-08', country: 'FRA', area: [1.3, 44.8], photos: [dordogneLot1, dordogneLot2, dordogneLot3, dordogneLot4, dordogneLot5] },
  { place: label('La Rochelle'), month: '2023-12', country: 'FRA', area: [-1.2, 46.2], photos: [laRochelle1, laRochelle2, laRochelle3, laRochelle4, laRochelle5] },
  { place: label('Bretagne', 'Brittany'), month: '2023-10', country: 'FRA', area: [-3, 48.2], photos: [bretagne, bretagneCote1, bretagneCote2, bretagneCote3, bretagneCote4] },
  { place: label('Portugal (Lisbonne et Sintra)', 'Portugal (Lisbon and Sintra)'), month: '2023-08', country: 'PRT', area: [-9.1, 38.8], photos: [lisbonne, lisbonneDuo, sintra, sintraPortrait, portugalBelem] },
  { place: label('Toulon'), month: '2023-08', country: 'FRA', area: [5.9, 43.1], photos: [toulon1, toulon2, toulon3, toulon4, toulon5] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [9.6, 53.6], photos: [hambourgAlster1, hambourgAlster2, hambourgAlster3, hambourgAlster4, hambourgAlster5] },
  { place: label('Hambourg', 'Hamburg'), month: '2023-06', country: 'DEU', area: [10.4, 53.6], photos: [hambourgParc1, hambourgParc2, hambourgParc3, hambourgParc4, hambourgParc5] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2023-03', country: 'BEL', area: [4, 51.1], photos: [rampagePaysage, rampageScene] },
  { place: label('Annecy'), month: '2023-02', country: 'FRA', area: [6, 46], photos: [annecy1, annecy2, annecy3, annecy4, annecy5] },
  { place: label('Rampage (Belgique)', 'Rampage (Belgium)'), month: '2022-10', country: 'BEL', area: [5.2, 51.1], photos: [rampageIndoor, rampage20223, rampage20224, rampage20225, rampage20226] },
  { place: label('Bretagne', 'Brittany'), month: '2022-09', country: 'FRA', area: [-3.8, 48.2], photos: [bretagneDunes1, bretagneDunes2, bretagneDunes3] },
  { place: label('Dour'), month: '2022-07', country: 'BEL', area: [3.8, 50.3], photos: [dour, dourNuit1, dourNuit2, dourNuit3, dourNuit4] },
  { place: label('Belgique', 'Belgium'), month: '2022-07', country: 'BEL', area: [4.8, 50.5], photos: [belgique1, belgique2] },
  { place: label('Pays-Bas', 'Netherlands'), month: '2022-05', country: 'NLD', area: [5.5, 52.3], photos: [paysBas1, paysBas2, paysBas3, paysBas4, paysBas5] },
  { place: label('Strasbourg'), month: '2021-12', country: 'FRA', area: [7.7, 48.6], photos: [strasbourg1, strasbourg2, strasbourg3, strasbourg4, strasbourg5] },
  { place: label('Venise', 'Venice'), month: '2020-08', endMonth: '2020-09', country: 'ITA', area: [12.3, 45.4], photos: [venise, veniseVue1, veniseVue2, veniseVue3, veniseVue4] },
  { place: label('France'), month: '2020-07', country: 'FRA', area: [2.2, 46.5], photos: [france20201, france20202, france20204] },
];
