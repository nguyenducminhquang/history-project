export type Language = 'vi' | 'en' | 'fr';

export type ThemeMode = 'light' | 'dark';

export type MapMode = 'regional' | 'citadel';

export type MapLayerId = 'topography' | 'hydrology' | 'defense' | 'resources';

export type CrossbowCameraPreset = 'overview' | 'trigger' | 'arrows' | 'bow' | 'profile';

export type CrossbowPartId = 'stock' | 'bow' | 'arrows' | 'trigger' | 'stand';

export type AchievementCategory = 'all' | 'military' | 'metallurgy' | 'agriculture' | 'culture';

export interface LocalizedText {
  vi: string;
  en: string;
  fr: string;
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
