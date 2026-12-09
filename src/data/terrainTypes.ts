import type { Language, LocalizedText, MapLayerId, MapMode } from '../types/exhibition';

export type TerrainTypeId =
  | 'karst-highlands'
  | 'piedmont-hills'
  | 'alluvial-delta'
  | 'coastal-estuary'
  | 'ancient-mounds'
  | 'hydraulic-moats';

export interface TerrainHighlightRegion {
  /** Center X in 800x550 SVG viewBox */
  cx: number;
  /** Center Y in 800x550 SVG viewBox */
  cy: number;
  /** Optional SVG path for highlighting the landform zone directly on the map */
  outlinePath: string;
  /** Label anchor in SVG coordinates */
  labelX: number;
  labelY: number;
}

export interface TerrainTypeSpec {
  id: TerrainTypeId;
  mapMode: MapMode;
  relatedLayer: MapLayerId;
  relatedLandmarkId: string;
  elevationRange: string;
  /** Representative elevation in meters used on the cross-section profile */
  elevationMeters: number;
  /** Accent hex colors for light and dark themes */
  accentLight: string;
  accentDark: string;
  code: string;
  name: LocalizedText;
  geomorphology: LocalizedText;
  shortTrait: LocalizedText;
  soilAndWater: LocalizedText;
  auLacUse: LocalizedText;
  highlight: TerrainHighlightRegion;
}

export interface CrossSectionSample {
  id: string;
  terrainId: TerrainTypeId;
  /** Horizontal ratio 0..1 along the transect */
  position: number;
  /** Relative elevation 0..1 for visual profile curve */
  heightRatio: number;
  elevationLabel: string;
  label: LocalizedText;
}

export const TERRAIN_TYPES: TerrainTypeSpec[] = [
  {
    id: 'karst-highlands',
    mapMode: 'regional',
    relatedLayer: 'topography',
    relatedLandmarkId: 'viet-bac-au-viet',
    elevationRange: '250–900 m',
    elevationMeters: 680,
    accentLight: '#8E5A14',
    accentDark: '#E8B857',
    code: 'DH-01',
    name: {
      vi: 'Núi đá vôi & Sơn địa Đông Bắc',
      en: 'Northeastern Karst Highlands',
      fr: 'Massifs Karstiques du Nord-Est',
    },
    geomorphology: {
      vi: 'Cánh cung đá vôi, đỉnh nhọn & thung lũng hẹp',
      en: 'Limestone karst ridges, jagged peaks & narrow passes',
      fr: 'Crêtes calcaires, pics escarpés & défilés étroits',
    },
    shortTrait: {
      vi: 'Phên dậu tự nhiên phía Bắc giàu quặng đồng, thiếc và gỗ lim.',
      en: 'Natural northern bastion rich in copper-tin ore and hardwood.',
      fr: 'Rempart naturel septentrional riche en cuivre, étain et bois dur.',
    },
    soilAndWater: {
      vi: 'Đá vôi phong hóa, rừng rậm nhiệt đới, khe suối dốc đổ về sông Cầu và sông Lô.',
      en: 'Weathered limestone strata, dense monsoon forest, steep streams feeding the Cau and Lo rivers.',
      fr: 'Strates calcaires, forêts denses et torrents alimentant les fleuves Cau et Lo.',
    },
    auLacUse: {
      vi: 'Địa bàn gốc của người Âu Việt; cung cấp nguyên liệu đồng thiếc luyện khí giới và tạo lá chắn địa hình chống quân Tần.',
      en: 'Ancestral homeland of the Au Viet; supplied bronze-casting ores and a rugged defensive shield against Qin incursions.',
      fr: 'Foyer ancestral des Au Viet ; source de minerais de bronze et bouclier défensif face aux Qin.',
    },
    highlight: {
      cx: 455,
      cy: 88,
      outlinePath:
        'M 110 22 C 255 10, 465 14, 588 68 C 562 124, 488 150, 392 146 C 282 142, 182 162, 108 136 Z',
      labelX: 350,
      labelY: 74,
    },
  },
  {
    id: 'piedmont-hills',
    mapMode: 'regional',
    relatedLayer: 'topography',
    relatedLandmarkId: 'phong-chau',
    elevationRange: '35–120 m',
    elevationMeters: 85,
    accentLight: '#B87D1E',
    accentDark: '#E6AE4A',
    code: 'DH-02',
    name: {
      vi: 'Trung du Đồi bát úp',
      en: 'Rolling Piedmont Dome Hills',
      fr: 'Collines en Coupoles du Piémont',
    },
    geomorphology: {
      vi: 'Gò đồi đất đỏ bazan – feralit lượn sóng chuyển tiếp',
      en: 'Undulating red laterite dome hills at the basin rim',
      fr: 'Collines latéritiques arrondies de transition',
    },
    shortTrait: {
      vi: 'Vành đai chuyển tiếp giữa núi cao và đồng bằng tại ngã ba Bạch Hạc.',
      en: 'Transition belt linking mountains and plains at the Bach Hac confluence.',
      fr: 'Zone tampon entre montagnes et delta au confluent de Bach Hac.',
    },
    soilAndWater: {
      vi: 'Đất feralit thoát nước tốt trên đỉnh đồi, xen thung lũng hẹp trồng hoa màu và đón dòng hợp lưu Đà – Thao – Lô.',
      en: 'Well-drained laterite hilltops alternating with fertile valleys where the Da, Thao, and Lo rivers merge.',
      fr: 'Sommets bien drainés alternant avec des vallons fertiles au confluent Da – Thao – Lo.',
    },
    auLacUse: {
      vi: 'Nơi cư trú lâu đời thời Văn Lang (Phong Châu) và tuyến hành lang trung chuyển lâm sản – đá quý xuống Cổ Loa.',
      en: 'Core settlement belt of earlier Van Lang (Phong Chau) and inland corridor funneling timber and ore to Co Loa.',
      fr: 'Berceau historique du Van Lang (Phong Chau) et couloir d’acheminement vers Co Loa.',
    },
    highlight: {
      cx: 288,
      cy: 196,
      outlinePath:
        'M 155 162 C 235 138, 338 148, 386 196 C 365 250, 272 268, 194 248 C 145 232, 128 188, 155 162 Z',
      labelX: 252,
      labelY: 224,
    },
  },
  {
    id: 'alluvial-delta',
    mapMode: 'regional',
    relatedLayer: 'resources',
    relatedLandmarkId: 'song-hong-delta',
    elevationRange: '2–6 m',
    elevationMeters: 4,
    accentLight: '#146356',
    accentDark: '#44C0A8',
    code: 'DH-03',
    name: {
      vi: 'Đồng bằng Châu thổ Phù sa',
      en: 'Fertile Alluvial Delta Plain',
      fr: 'Plaine Alluviale du Delta',
    },
    geomorphology: {
      vi: 'Bãi bồi sông Hồng – sông Mã bằng phẳng, giàu phù sa',
      en: 'Flat silt-nourished plains of the Red and Ma rivers',
      fr: 'Basses plaines limoneuses des fleuves Rouge et Ma',
    },
    shortTrait: {
      vi: 'Vựa lúa nước 2 vụ nuôi sống cư dân Lạc Việt và đội quân Cổ Loa.',
      en: 'Double-crop wet-rice granary sustaining Lac Viet communes.',
      fr: 'Grenier rizicole à deux récoltes nourrissant l’État d’Âu Lạc.',
    },
    soilAndWater: {
      vi: 'Lớp đất phù sa mịn bồi đắp sau mỗi mùa lũ, mạng lưới sông phân lưu và kênh rạch chằng chịt.',
      en: 'Fine alluvial silt replenished annually by monsoon floods, webbed by braided distributaries and canals.',
      fr: 'Limons fins renouvelés par les crues annuelles, irrigués par un dense réseau de bras fluviaux.',
    },
    auLacUse: {
      vi: 'Phát triển nông nghiệp lúa nước dùng lưỡi cày đồng Đông Sơn, tập trung mật độ dân cư cao nhất toàn quốc.',
      en: 'Supported intensive wet-rice farming with Dong Son bronze ploughshares and the kingdom’s densest settlements.',
      fr: 'Foyer de la riziculture intensive aux socs de bronze Dong Son et des plus fortes densités humaines.',
    },
    highlight: {
      cx: 472,
      cy: 332,
      outlinePath:
        'M 345 292 C 415 248, 558 258, 616 324 C 608 392, 512 432, 412 414 C 338 396, 312 332, 345 292 Z',
      labelX: 486,
      labelY: 368,
    },
  },
  {
    id: 'coastal-estuary',
    mapMode: 'regional',
    relatedLayer: 'hydrology',
    relatedLandmarkId: 'bach-dang-coast',
    elevationRange: '0–4 m',
    elevationMeters: 1,
    accentLight: '#1C4E78',
    accentDark: '#63AFE6',
    code: 'DH-04',
    name: {
      vi: 'Cửa sông Bãi triều & Ven biển',
      en: 'Tidal Estuaries & Coastal Marshes',
      fr: 'Estuaires à Marées & Littoral',
    },
    geomorphology: {
      vi: 'Cửa sông hình phễu, cồn cát & rừng ngập mặn ven Vịnh Bắc Bộ',
      en: 'Funnel estuaries, sandbars & tidal mangrove marshes',
      fr: 'Estuaires évasés, bancs de sable & mangroves littorales',
    },
    shortTrait: {
      vi: 'Cửa ngõ ra biển Đông, nơi làm muối, đánh cá và đậu thuyền chiến.',
      en: 'Maritime gateway for salt flats, fisheries, and war-canoe harbors.',
      fr: 'Porte maritime dédiée aux salines, à la pêche et aux flottes.',
    },
    soilAndWater: {
      vi: 'Đất ngập mặn pha cát, biên độ thủy triều lớn tạo luồng lạch sâu tự nhiên nối thẳng vào nội địa.',
      en: 'Brackish sandy mudflats shaped by strong tidal swings carving navigable deep-water channels inland.',
      fr: 'Vasières saumâtres façonnées par de fortes marées ouvrant des chenaux profonds vers l’intérieur.',
    },
    auLacUse: {
      vi: 'Hành lang hàng hải từ Cổ Loa theo sông Cầu – Bạch Đằng ra Vịnh Bắc Bộ, giao thương rộng khắp Đông Nam Á.',
      en: 'Connected Co Loa via the Cau and Bach Dang waterways to the Gulf of Tonkin for regional maritime trade.',
      fr: 'Reliait Co Loa au golfe du Tonkin par le fleuve Cau et Bach Dang pour les échanges maritimes.',
    },
    highlight: {
      cx: 656,
      cy: 306,
      outlinePath:
        'M 605 224 C 668 214, 718 258, 704 334 C 682 396, 622 424, 578 394 C 588 338, 608 278, 605 224 Z',
      labelX: 652,
      labelY: 342,
    },
  },
  {
    id: 'ancient-mounds',
    mapMode: 'citadel',
    relatedLayer: 'topography',
    relatedLandmarkId: 'thanh-trung',
    elevationRange: '7–14 m',
    elevationMeters: 12,
    accentLight: '#B33224',
    accentDark: '#EE6E5E',
    code: 'DH-05',
    name: {
      vi: 'Gò đồi Phù sa cổ Cổ Loa',
      en: 'Cổ Loa Elevated Ancient Mounds',
      fr: 'Tertres Alluviaux Anciens de Cổ Loa',
    },
    geomorphology: {
      vi: 'Bậc thềm phù sa cổ Pleistocen cao ráo nổi giữa đồng trũng',
      en: 'Dry Pleistocene river-terrace hillocks rising above lowlands',
      fr: 'Terrasses fluviatiles pléistocènes dominant la plaine inondable',
    },
    shortTrait: {
      vi: 'Nền đất cao tự nhiên chống lũ được nối liền thành 3 vòng thành xoáy ốc.',
      en: 'Flood-safe natural hillocks linked directly into three spiral ramparts.',
      fr: 'Buttes naturelles hors crue reliées en trois remparts concentriques.',
    },
    soilAndWater: {
      vi: 'Đất sét pha cát kết cấu chặt, cao hơn mực nước lũ trung bình 4–8 m, lý tưởng để đắp thành đất nện.',
      en: 'Compacted sandy-clay strata standing 4–8 m above flood levels, ideal for layered rammed-earth walls.',
      fr: 'Argiles sableuses compactes dominant les crues de 4 à 8 m, idéales pour la terre damée.',
    },
    auLacUse: {
      vi: 'An Dương Vương tận dụng chuỗi gò tự nhiên làm thân lũy Thành Ngoại và Thành Trung, giảm mạnh công sức đào đắp mà tăng tầm bao quát.',
      en: 'An Duong Vuong incorporated existing hillocks into the Outer and Middle walls, saving earthwork while gaining commanding elevation.',
      fr: 'An Duong Vuong intégra ces tertres aux enceintes extérieure et médiane, réduisant le terrassement tout en dominant la plaine.',
    },
    highlight: {
      cx: 400,
      cy: 245,
      outlinePath:
        'M 192 242 C 194 148, 302 96, 424 102 C 556 108, 636 168, 622 262 C 606 346, 506 388, 392 384 C 278 380, 190 326, 192 242 Z',
      labelX: 400,
      labelY: 162,
    },
  },
  {
    id: 'hydraulic-moats',
    mapMode: 'citadel',
    relatedLayer: 'hydrology',
    relatedLandmarkId: 'dam-ca-hoang-giang',
    elevationRange: '2–5 m',
    elevationMeters: 4,
    accentLight: '#17668C',
    accentDark: '#5AB6E8',
    code: 'DH-06',
    name: {
      vi: 'Thung lũng Hào nước & Đầm lầy',
      en: 'Hydraulic Moats & Paleo-River Basin',
      fr: 'Douves Hydrauliques & Bassin Fluvial',
    },
    geomorphology: {
      vi: 'Lòng sông cổ Hoàng Giang, Đầm Cả trũng nước & 3 vòng hào thông nhau',
      en: 'Hoang Giang paleo-channel, Dam Ca lagoon & triple moat network',
      fr: 'Paléo-chenal du Hoang Giang, lagune Dam Ca & triple réseau de douves',
    },
    shortTrait: {
      vi: 'Hệ thống thủy lợi – quân cảng khép kín giúp thủy binh cơ động xuyên thành.',
      en: 'Closed hydraulic harbor letting war canoes maneuver between rampart rings.',
      fr: 'Port hydraulique protégé permettant aux barques de patrouiller entre les murs.',
    },
    soilAndWater: {
      vi: 'Vùng trũng bùn sét giữ nước quanh năm; nước sông Hoàng Giang chảy qua cửa Thủy Môn điều tiết mực nước cả ba vòng hào.',
      en: 'Clay-lined depressions holding water year-round, regulated by the South Watergate drawing directly from the Hoang Giang.',
      fr: 'Dépressions argileuses retenant l’eau toute l’année, régulées par la Porte d’Eau Sud depuis le Hoang Giang.',
    },
    auLacUse: {
      vi: 'Biến Cổ Loa thành pháo đài thủy – bộ liên hoàn: cản bước bộ binh đối phương, đồng thời là xưởng đóng và neo đậu thuyền chiến.',
      en: 'Turned Co Loa into an amphibious fortress blocking enemy infantry while sheltering a rapid-response naval fleet.',
      fr: 'Transforma Co Loa en forteresse amphibie bloquant l’infanterie ennemie tout en abritant la flotte royale.',
    },
    highlight: {
      cx: 416,
      cy: 412,
      outlinePath:
        'M 136 446 C 242 422, 330 364, 415 352 C 504 358, 578 410, 742 414 L 742 478 C 580 486, 360 492, 136 488 Z',
      labelX: 416,
      labelY: 460,
    },
  },
];

export const REGIONAL_CROSS_SECTION: CrossSectionSample[] = [
  {
    id: 'cs-highlands',
    terrainId: 'karst-highlands',
    position: 0.08,
    heightRatio: 0.92,
    elevationLabel: '900 m',
    label: { vi: 'Núi đá vôi', en: 'Karst Peaks', fr: 'Karst' },
  },
  {
    id: 'cs-piedmont',
    terrainId: 'piedmont-hills',
    position: 0.32,
    heightRatio: 0.48,
    elevationLabel: '120 m',
    label: { vi: 'Đồi bát úp', en: 'Piedmont Hills', fr: 'Collines' },
  },
  {
    id: 'cs-mounds',
    terrainId: 'ancient-mounds',
    position: 0.54,
    heightRatio: 0.25,
    elevationLabel: '14 m',
    label: { vi: 'Gò Cổ Loa', en: 'Cổ Loa Mounds', fr: 'Tertres Cổ Loa' },
  },
  {
    id: 'cs-delta',
    terrainId: 'alluvial-delta',
    position: 0.74,
    heightRatio: 0.14,
    elevationLabel: '4 m',
    label: { vi: 'Châu thổ', en: 'Alluvial Delta', fr: 'Delta' },
  },
  {
    id: 'cs-coast',
    terrainId: 'coastal-estuary',
    position: 0.94,
    heightRatio: 0.05,
    elevationLabel: '0 m',
    label: { vi: 'Vịnh Bắc Bộ', en: 'Gulf Coast', fr: 'Littoral' },
  },
];

export const CITADEL_CROSS_SECTION: CrossSectionSample[] = [
  {
    id: 'cs-river',
    terrainId: 'hydraulic-moats',
    position: 0.07,
    heightRatio: 0.12,
    elevationLabel: '3 m',
    label: { vi: 'Hoàng Giang', en: 'Hoang Giang', fr: 'Hoang Giang' },
  },
  {
    id: 'cs-damca',
    terrainId: 'hydraulic-moats',
    position: 0.23,
    heightRatio: 0.08,
    elevationLabel: '2 m',
    label: { vi: 'Đầm Cả', en: 'Dam Ca', fr: 'Dam Ca' },
  },
  {
    id: 'cs-outer',
    terrainId: 'ancient-mounds',
    position: 0.42,
    heightRatio: 0.58,
    elevationLabel: '9 m',
    label: { vi: 'Thành Ngoại', en: 'Outer Wall', fr: 'Mur Extérieur' },
  },
  {
    id: 'cs-middle',
    terrainId: 'ancient-mounds',
    position: 0.65,
    heightRatio: 0.72,
    elevationLabel: '11 m',
    label: { vi: 'Thành Trung', en: 'Middle Wall', fr: 'Mur Médian' },
  },
  {
    id: 'cs-inner',
    terrainId: 'ancient-mounds',
    position: 0.89,
    heightRatio: 0.92,
    elevationLabel: '14 m',
    label: { vi: 'Thành Nội', en: 'Inner Keep', fr: 'Cité Royale' },
  },
];

export const TERRAIN_UI_COPY: Record<
  Language,
  {
    atlasKicker: string;
    atlasTitle: string;
    atlasHint: string;
    soilWaterLabel: string;
    auLacUseLabel: string;
    highlightActiveLabel: string;
    viewOnMapLabel: string;
    clearHighlightLabel: string;
    profileRegionalTitle: string;
    profileCitadelTitle: string;
    scaleLabel: string;
    modeTagRegional: string;
    modeTagCitadel: string;
  }
> = {
  vi: {
    atlasKicker: 'Tập bản đồ Minh họa Địa mạo',
    atlasTitle: 'Các dạng địa hình đặc trưng của không gian Âu Lạc – Cổ Loa',
    atlasHint:
      'Chọn từng dạng địa hình minh họa để tô sáng vùng phân bố tương ứng trên bản đồ và xem mặt cắt địa chất – giá trị sử dụng thời Âu Lạc.',
    soilWaterLabel: 'Cấu tạo đất đá & Thủy văn',
    auLacUseLabel: 'Vai trò với văn minh Âu Lạc',
    highlightActiveLabel: 'Đang tô sáng trên bản đồ',
    viewOnMapLabel: 'Xem vùng trên bản đồ',
    clearHighlightLabel: 'Bỏ tô sáng',
    profileRegionalTitle: 'Mặt cắt địa hình Tây Bắc → Đông Nam (Núi cao → Trung du → Châu thổ → Biển)',
    profileCitadelTitle: 'Mặt cắt địa hình & hào nước Thành Cổ Loa (Sông Hoàng Giang → 3 vòng thành)',
    scaleLabel: 'Tỉ lệ',
    modeTagRegional: 'Bản đồ Bắc Bộ',
    modeTagCitadel: 'Bản đồ Cổ Loa',
  },
  en: {
    atlasKicker: 'Illustrated Geomorphology Atlas',
    atlasTitle: 'Characteristic Landforms of the Âu Lạc & Cổ Loa Landscape',
    atlasHint:
      'Select any illustrated terrain form to highlight its zone on the topographic map and examine its geological strata and strategic role.',
    soilWaterLabel: 'Geology & Hydrology',
    auLacUseLabel: 'Role in Âu Lạc Civilization',
    highlightActiveLabel: 'Highlighted on map',
    viewOnMapLabel: 'Locate on map',
    clearHighlightLabel: 'Clear highlight',
    profileRegionalTitle: 'NW → SE Elevation Profile (Karst Peaks → Piedmont → Delta → Gulf)',
    profileCitadelTitle: 'Cổ Loa Hydraulic & Rampart Profile (Hoang Giang → Triple Walls)',
    scaleLabel: 'Scale',
    modeTagRegional: 'Regional Map',
    modeTagCitadel: 'Citadel Map',
  },
  fr: {
    atlasKicker: 'Atlas Géomorphologique Illustré',
    atlasTitle: 'Les reliefs caractéristiques du territoire d’Âu Lạc et de Cổ Loa',
    atlasHint:
      'Sélectionnez un relief illustré pour mettre en évidence sa zone sur la carte topographique et explorer sa géologie ainsi que son rôle stratégique.',
    soilWaterLabel: 'Strates & Hydrologie',
    auLacUseLabel: 'Rôle dans la civilisation d’Âu Lạc',
    highlightActiveLabel: 'Surligné sur la carte',
    viewOnMapLabel: 'Localiser sur la carte',
    clearHighlightLabel: 'Effacer',
    profileRegionalTitle: 'Coupe topographique NO → SE (Karst → Piémont → Delta → Golfe)',
    profileCitadelTitle: 'Coupe hydraulique et remparts de Cổ Loa (Hoang Giang → 3 enceintes)',
    scaleLabel: 'Échelle',
    modeTagRegional: 'Carte régionale',
    modeTagCitadel: 'Carte de Cổ Loa',
  },
};
