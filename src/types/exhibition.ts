export type Language = 'vi' | 'en' | 'fr';

export type ThemeMode = 'light' | 'dark';

export type MapMode = 'regional' | 'citadel';

export type MapLayerId = 'topography' | 'hydrology' | 'defense' | 'resources';

export type CrossbowCameraPreset = 'overview' | 'range' | 'trigger' | 'arrows' | 'bow' | 'profile';

export type CrossbowPartId = 'stock' | 'bow' | 'arrows' | 'trigger' | 'stand';

export type CrossbowFiringState = 'ready' | 'firing' | 'spent';

export type AchievementCategory = 'all' | 'military' | 'metallurgy' | 'agriculture' | 'culture';

export type CitadelLayerId =
  | 'outer'
  | 'middle'
  | 'inner'
  | 'waterways'
  | 'landmarks'
  | 'engineering';

export type CitadelCameraPreset = 'overview' | 'inner' | 'watergate' | 'ramparts' | 'plan';

export type CitadelStructureId =
  | 'outer-rampart'
  | 'middle-rampart'
  | 'inner-citadel'
  | 'rampart-cutaway'
  | 'water-moats'
  | 'south-watergate'
  | 'palace-platform'
  | 'pearl-well'
  | 'cau-vuc-foundry';

export type EpistemicBasis = 'archaeological' | 'hybrid' | 'illustrative';

export interface LocalizedText {
  vi: string;
  en: string;
  fr: string;
}

export interface CitadelStructureSpec {
  id: CitadelStructureId;
  layer: CitadelLayerId;
  cameraPreset: CitadelCameraPreset;
  focusPosition: [number, number, number];
  focusTarget: [number, number, number];
  epistemic: EpistemicBasis;
  dimensions: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  evidenceNote: LocalizedText;
  reconstructionNote: LocalizedText;
}

export interface TimelineEra {
  id: string;
  year: string;
  eraLabel: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  keyFact: LocalizedText;
}

export interface LegendAct {
  id: string;
  actNumber: string;
  title: LocalizedText;
  quote: LocalizedText;
  mythNarrative: LocalizedText;
  historicalCore: LocalizedText;
  landmarkLink: LocalizedText;
}

export interface PreservationPhoto {
  id: string;
  src: string;
  aspect: 'wide' | 'square' | 'landscape';
  caption: LocalizedText;
  detail: LocalizedText;
  credit: LocalizedText;
}

export interface MapLandmark {
  id: string;
  mapMode: MapMode;
  x: number;
  y: number;
  layer: MapLayerId;
  elevation: string;
  coordinates: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  naturalCondition: LocalizedText;
  strategicRole: LocalizedText;
  archaeologicalNote: LocalizedText;
}

export interface NaturalFactor {
  id: string;
  metric: string;
  unit: LocalizedText;
  title: LocalizedText;
  description: LocalizedText;
}

export interface SocialTier {
  id: string;
  level: number;
  sharePercent: string;
  title: LocalizedText;
  role: LocalizedText;
  rightsAndDuties: LocalizedText;
  evidence: LocalizedText;
}

export interface EthnicGroupInfo {
  id: 'au-viet' | 'lac-viet';
  name: LocalizedText;
  region: LocalizedText;
  leader: LocalizedText;
  economy: LocalizedText;
  contribution: LocalizedText;
}

export interface AchievementItem {
  id: string;
  accessionNo: string;
  category: Exclude<AchievementCategory, 'all'>;
  period: string;
  dimensions: string;
  location: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  material: LocalizedText;
  significance: LocalizedText;
  archaeologicalDetail: LocalizedText;
  illustrationId: 'coloa' | 'crossbow' | 'drum' | 'plow' | 'boat' | 'ceramic';
}

export interface CrossbowPartSpec {
  id: CrossbowPartId;
  cameraPreset: CrossbowCameraPreset;
  name: LocalizedText;
  material: LocalizedText;
  measurement: string;
  description: LocalizedText;
}

export interface AudioChapter {
  id: string;
  number: string;
  sectionId: string;
  durationSec: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  script: LocalizedText;
}
