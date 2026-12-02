import { useMemo, useState } from 'react';
import { Compass, Layers, MapPin, Mountain, Shield, Waves } from 'lucide-react';
import { MAP_LANDMARKS, NATURAL_FACTORS, UI_COPY } from '../data/content';
import type { Language, MapLayerId, MapMode } from '../types/exhibition';
import { filterMapLandmarks, toggleMapLayer } from '../utils/exhibitionLogic';

interface InteractiveMapSectionProps {
  lang: Language;
}

const ALL_LAYERS: MapLayerId[] = ['topography', 'hydrology', 'defense', 'resources'];

export function InteractiveMapSection({ lang }: InteractiveMapSectionProps) {
  const copy = UI_COPY[lang].mapSection;
  const [mapMode, setMapMode] = useState<MapMode>('regional');
  const [activeLayers, setActiveLayers] = useState<Set<MapLayerId>>(
    () => new Set<MapLayerId>(ALL_LAYERS),
  );
  const [selectedId, setSelectedId] = useState<string>('co-loa-regional');

  const visibleLandmarks = useMemo(
    () => filterMapLandmarks(MAP_LANDMARKS, mapMode, activeLayers),
    [mapMode, activeLayers],
  );

  const selectedLandmark = useMemo(() => {
    const exact = visibleLandmarks.find((l) => l.id === selectedId);
    if (exact) return exact;
    return visibleLandmarks[0] ?? MAP_LANDMARKS.find((l) => l.mapMode === mapMode) ?? null;
  }, [visibleLandmarks, selectedId, mapMode]);

  const handleModeChange = (mode: MapMode) => {
    setMapMode(mode);
    const first = MAP_LANDMARKS.find((l) => l.mapMode === mode && activeLayers.has(l.layer))
      ?? MAP_LANDMARKS.find((l) => l.mapMode === mode);
    if (first) setSelectedId(first.id);
  };

  const handleToggleLayer = (layer: MapLayerId) => {
    setActiveLayers((prev) => toggleMapLayer(prev, layer));
  };

  const layerIcons: Record<MapLayerId, typeof Mountain> = {
    topography: Mountain,
    hydrology: Waves,
    defense: Shield,
    resources: Layers,
  };

  return (
    <section
      id="map"
      className="py-16 lg:py-24 border-t border-[#DDD8CE] dark:border-[#2E2A24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C5A2B] dark:text-[#D4A359] mb-2">
            {copy.kicker}
          </p>
          <h2 className="text-3xl lg:text-4xl font-semibold text-[#181614] dark:text-[#F2EFE9] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-3 text-base text-[#57524B] dark:text-[#A8A095] leading-relaxed">
            {copy.lead}
          </p>
        </div>

        {/* Map Mode Switcher + Data Layer Toggles */}
        <div className="flex flex-col gap-3.5 mb-6 pb-5 border-b border-[#DDD8CE] dark:border-[#2E2A24]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={copy.title}
              className="inline-flex flex-wrap p-1 rounded-lg bg-[#EAE5DC] dark:bg-[#1E1B17]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mapMode === 'regional'}
                onClick={() => handleModeChange('regional')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mapMode === 'regional'
                    ? 'bg-[#FFFFFF] dark:bg-[#2C2721] text-[#181614] dark:text-[#F2EFE9] shadow-sm'
                    : 'text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                }`}
              >
                {copy.regionalTab}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mapMode === 'citadel'}
                onClick={() => handleModeChange('citadel')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mapMode === 'citadel'
                    ? 'bg-[#FFFFFF] dark:bg-[#2C2721] text-[#181614] dark:text-[#F2EFE9] shadow-sm'
                    : 'text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                }`}
              >
                {copy.citadelTab}
              </button>
            </div>
          </div>

          {/* Interactive Map Layers — single balanced row */}
          <div className="flex flex-wrap items-center gap-2" aria-label={copy.layersHeading}>
            <span className="text-xs font-medium text-[#7A736A] dark:text-[#8E867B] mr-1">
              {copy.layersHeading}:
            </span>
            {ALL_LAYERS.map((layer) => {
              const Icon = layerIcons[layer];
              const enabled = activeLayers.has(layer);
              return (
                <button
                  key={layer}
                  type="button"
                  aria-pressed={enabled}
                  onClick={() => handleToggleLayer(layer)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    enabled
                      ? 'border-[#8C5A2B] dark:border-[#D4A359] bg-[#8C5A2B]/10 dark:bg-[#D4A359]/15 text-[#181614] dark:text-[#F2EFE9]'
                      : 'border-[#DDD8CE] dark:border-[#2E2A24] bg-transparent text-[#7A736A] dark:text-[#7E766B] hover:border-[#A89E90]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.layers[layer]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Map + Curatorial Inspector Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Topographic SVG Map */}
          <div className="lg:col-span-7 relative rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#EFECE3] dark:bg-[#171512] overflow-hidden flex flex-col">
            <div className="relative w-full aspect-[16/11] min-h-[340px]">
              <svg
                viewBox="0 0 800 550"
                className="w-full h-full block"
                role="img"
                aria-label={mapMode === 'regional' ? copy.regionalTab : copy.citadelTab}
              >
                <defs>
                  <pattern
                    id="mapGrid"
                    width="40"
                    height="40"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 40 0 L 0 0 0 40"
                      fill="none"
                      className="stroke-[#181614]/[0.05] dark:stroke-[#F2EFE9]/[0.05]"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>

                {/* Base archival cartographic paper & graticule */}
                <rect
                  x="0"
                  y="0"
                  width="800"
                  height="550"
                  className="fill-[#EFECE3] dark:fill-[#171512]"
                />
                <rect x="0" y="0" width="800" height="550" fill="url(#mapGrid)" />

                {mapMode === 'regional' ? (
                  <g>
                    {/* Gulf of Tonkin / East Sea */}
                    <path
                      d="M 655 180 C 690 225, 705 268, 678 320 C 648 375, 595 435, 520 550 L 800 550 L 800 180 Z"
                      className="fill-[#C9DCE3] dark:fill-[#1A2D36]"
                    />
                    <text
                      x="712"
                      y="430"
                      className="fill-[#4E6E7A] dark:fill-[#7BA0AF] text-[12px] font-serif italic"
                      textAnchor="middle"
                    >
                      {lang === 'vi' ? 'Vịnh Bắc Bộ' : lang === 'fr' ? 'Golfe du Tonkin' : 'Gulf of Tonkin'}
                    </text>

                    {/* Topography Layer: Highland & Piedmont elevation contour bands */}
                    {activeLayers.has('topography') && (
                      <g>
                        {/* High northern & northwest mountain relief */}
                        <path
                          d="M 0 0 L 660 0 C 615 80, 560 128, 495 152 C 425 178, 355 162, 290 210 C 215 265, 165 360, 120 475 L 0 475 Z"
                          className="fill-[#DDD3BF] dark:fill-[#26221C]"
                        />
                        <path
                          d="M 0 0 L 585 0 C 540 62, 488 106, 422 126 C 350 148, 280 135, 224 185 C 155 245, 118 335, 76 430 L 0 430 Z"
                          className="fill-[#CFC2A8] dark:fill-[#2F2A22]"
                        />
                        {/* Contour lines */}
                        <path
                          d="M 40 310 C 120 260, 190 200, 275 168 C 365 135, 455 138, 540 88 C 585 60, 620 28, 645 0"
                          fill="none"
                          className="stroke-[#9B886C] dark:stroke-[#594E3E]"
                          strokeWidth="1.2"
                          strokeDasharray="5 4"
                        />
                        <path
                          d="M 110 420 C 175 350, 235 280, 315 235 C 390 192, 495 190, 610 145"
                          fill="none"
                          className="stroke-[#AE9C80] dark:stroke-[#4A4135]"
                          strokeWidth="1"
                        />
                        {/* Mountain peak hachures */}
                        <path
                          d="M 160 110 L 185 78 L 210 110 M 245 92 L 268 62 L 292 92 M 445 86 L 472 52 L 498 86 M 520 115 L 542 88 L 564 115"
                          fill="none"
                          className="stroke-[#7E6B52] dark:stroke-[#786B58]"
                          strokeWidth="1.4"
                        />
                      </g>
                    )}

                    {/* Resources Layer: Alluvial wet-rice basin & upland ore zones */}
                    {activeLayers.has('resources') && (
                      <g>
                        {/* Fertile Red River alluvial delta */}
                        <ellipse
                          cx="478"
                          cy="332"
                          rx="135"
                          ry="82"
                          className="fill-[#9CAF88]/30 dark:fill-[#4D6443]/30 stroke-[#697F57] dark:stroke-[#7C986E]"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                        />
                        {/* Ma River fertile basin */}
                        <ellipse
                          cx="422"
                          cy="458"
                          rx="74"
                          ry="38"
                          className="fill-[#9CAF88]/25 dark:fill-[#4D6443]/25 stroke-[#697F57] dark:stroke-[#7C986E]"
                          strokeWidth="1"
                          strokeDasharray="3 3"
                        />
                        {/* Mineral copper-tin upland zone */}
                        <circle
                          cx="468"
                          cy="98"
                          r="42"
                          className="fill-[#B67A45]/18 dark:fill-[#D4A359]/18 stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                        />
                      </g>
                    )}

                    {/* Hydrology Layer: Red River, Da, Lo, Cau, Ma Rivers */}
                    {activeLayers.has('hydrology') && (
                      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                        {/* Song Thao / Red River main channel */}
                        <path
                          d="M 75 42 C 155 110, 225 165, 295 196 C 370 228, 435 245, 488 265 C 538 286, 595 335, 646 378"
                          className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]"
                          strokeWidth="4.2"
                        />
                        {/* Song Da tributary */}
                        <path
                          d="M 55 215 C 140 218, 225 222, 295 196"
                          className="stroke-[#5D8FA7] dark:stroke-[#548BA6]"
                          strokeWidth="2.8"
                        />
                        {/* Song Lo tributary */}
                        <path
                          d="M 285 25 C 296 95, 292 145, 295 196"
                          className="stroke-[#5D8FA7] dark:stroke-[#548BA6]"
                          strokeWidth="2.5"
                        />
                        {/* Song Cau & Hoang Giang loop passing Co Loa to Bach Dang */}
                        <path
                          d="M 412 52 C 445 140, 480 205, 492 256 C 548 258, 610 272, 682 298"
                          className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]"
                          strokeWidth="2.6"
                        />
                        {/* Song Ma southern river */}
                        <path
                          d="M 160 398 C 265 425, 355 446, 416 454 C 468 462, 515 476, 558 492"
                          className="stroke-[#5D8FA7] dark:stroke-[#548BA6]"
                          strokeWidth="2.8"
                        />
                      </g>
                    )}

                    {/* Defense Layer: Au Lac Realm boundary & strategic movement corridors */}
                    {activeLayers.has('defense') && (
                      <g fill="none">
                        {/* Approximate Au Lac realm frontier */}
                        <path
                          d="M 178 135 C 285 52, 470 32, 608 118 C 675 162, 705 245, 688 320 C 655 405, 565 495, 435 512 C 305 525, 210 462, 165 365 C 132 295, 138 188, 178 135 Z"
                          className="stroke-[#9E2A2B] dark:stroke-[#D6685E]"
                          strokeWidth="1.8"
                          strokeDasharray="7 5"
                        />
                        {/* Relocation axis: Phong Chau -> Co Loa & Au Viet alliance line */}
                        <path
                          d="M 292 192 Q 395 215 486 254"
                          className="stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                        />
                        <path
                          d="M 472 102 Q 492 178 492 248"
                          className="stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                        />
                      </g>
                    )}
                  </g>
                ) : (
                  /* CITADEL MAP: CO LOA 3-RING TOPOGRAPHY & HYDRAULIC MOATS */
                  <g>
                    {/* Topography Layer: Natural elevated mounds (gò đồi cổ) */}
                    {activeLayers.has('topography') && (
                      <g>
                        <ellipse
                          cx="395"
                          cy="255"
                          rx="295"
                          ry="198"
                          className="fill-[#E4DEC9] dark:fill-[#1F1C17]"
                        />
                        <ellipse
                          cx="402"
                          cy="248"
                          rx="208"
                          ry="138"
                          className="fill-[#D8CEB5] dark:fill-[#27231C]"
                        />
                        <ellipse
                          cx="400"
                          cy="248"
                          rx="96"
                          ry="70"
                          className="fill-[#CCC0A3] dark:fill-[#302B22]"
                        />
                        {/* Subtle elevation contour marks */}
                        <text
                          x="150"
                          y="148"
                          className="fill-[#7D705C] dark:fill-[#8A7D6B] text-[10px] font-mono"
                        >
                          +7m
                        </text>
                        <text
                          x="228"
                          y="174"
                          className="fill-[#7D705C] dark:fill-[#8A7D6B] text-[10px] font-mono"
                        >
                          +10m
                        </text>
                        <text
                          x="472"
                          y="196"
                          className="fill-[#7D705C] dark:fill-[#8A7D6B] text-[10px] font-mono"
                        >
                          +14m
                        </text>
                      </g>
                    )}

                    {/* Hydrology Layer: Hoang Giang River, Dam Ca Naval Lagoon & 3 Interconnected Moats */}
                    {activeLayers.has('hydrology') && (
                      <g>
                        {/* Outer moat ring */}
                        <path
                          d="M 155 245 C 148 130, 275 68, 430 75 C 585 82, 675 155, 658 265 C 642 365, 535 422, 392 418 C 250 414, 162 348, 155 245 Z"
                          fill="none"
                          className="stroke-[#4C7E96]/75 dark:stroke-[#5C9BB8]/70"
                          strokeWidth="16"
                        />
                        {/* Middle moat ring */}
                        <path
                          d="M 228 242 C 232 162, 315 128, 412 135 C 515 142, 578 192, 565 268 C 552 342, 468 372, 388 368 C 295 362, 224 316, 228 242 Z"
                          fill="none"
                          className="stroke-[#4C7E96]/70 dark:stroke-[#5C9BB8]/65"
                          strokeWidth="11"
                        />
                        {/* Inner moat around rectangular Thành Nội */}
                        <rect
                          x="332"
                          y="202"
                          width="136"
                          height="94"
                          rx="6"
                          fill="none"
                          className="stroke-[#4C7E96]/80 dark:stroke-[#5C9BB8]/75"
                          strokeWidth="8"
                        />
                        {/* Dam Ca Lagoon (Naval Basin) */}
                        <ellipse
                          cx="415"
                          cy="392"
                          rx="66"
                          ry="28"
                          className="fill-[#5E93AC]/80 dark:fill-[#3C6E85]/80"
                        />
                        {/* Hoang Giang River passing south of citadel */}
                        <path
                          d="M 28 468 C 165 448, 295 452, 422 444 C 545 436, 668 456, 775 430"
                          fill="none"
                          className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]"
                          strokeWidth="14"
                          strokeLinecap="round"
                        />
                        {/* Watergate Canal linking Hoang Giang -> Dam Ca -> Inner Moats */}
                        <path
                          d="M 420 444 L 415 392 L 400 296"
                          fill="none"
                          className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]"
                          strokeWidth="7"
                        />
                        <text
                          x="660"
                          y="472"
                          className="fill-[#3D6A80] dark:fill-[#7AB4CE] text-[12px] font-serif italic"
                          textAnchor="middle"
                        >
                          {lang === 'vi' ? 'Sông Hoàng Giang' : 'Hoang Giang River'}
                        </text>
                      </g>
                    )}

                    {/* Defense Layer: Three Concentric Rammed-Earth Ramparts + Bastions */}
                    {activeLayers.has('defense') && (
                      <g fill="none">
                        {/* Outer Rampart (Thành Ngoại - 8 km) */}
                        <path
                          d="M 168 245 C 162 142, 282 82, 428 89 C 574 96, 660 162, 644 264 C 628 355, 526 408, 392 404 C 258 400, 174 338, 168 245 Z"
                          className="stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="6"
                        />
                        {/* Middle Rampart (Thành Trung - 6.5 km) */}
                        <path
                          d="M 240 242 C 244 172, 320 140, 412 147 C 505 154, 564 198, 552 266 C 540 332, 462 359, 388 355 C 304 350, 236 308, 240 242 Z"
                          className="stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="5.5"
                        />
                        {/* Inner Rampart (Thành Nội - 1.65 km rectangle with projecting bastions) */}
                        <rect
                          x="342"
                          y="212"
                          width="116"
                          height="74"
                          rx="2"
                          className="stroke-[#9E2A2B] dark:stroke-[#DF6C62] fill-[#9E2A2B]/10 dark:fill-[#DF6C62]/12"
                          strokeWidth="4.5"
                        />
                      </g>
                    )}

                    {/* Resources Layer: Foundry & Cau Vuc Arsenal Zone */}
                    {activeLayers.has('resources') && (
                      <g>
                        <circle
                          cx="545"
                          cy="358"
                          r="38"
                          className="fill-[#B67A45]/22 dark:fill-[#D4A359]/22 stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                          strokeWidth="1.2"
                          strokeDasharray="3 3"
                        />
                        <circle
                          cx="400"
                          cy="248"
                          r="24"
                          className="fill-[#9CAF88]/20 stroke-[#697F57]"
                          strokeWidth="1"
                          strokeDasharray="2 2"
                        />
                      </g>
                    )}
                  </g>
                )}

                {/* Compass Rose (top-right corner of map) */}
                <g transform="translate(744, 52)">
                  <circle
                    r="22"
                    className="fill-[#F7F6F2]/85 dark:fill-[#1A1815]/85 stroke-[#CFC7B9] dark:stroke-[#38332B]"
                    strokeWidth="1"
                  />
                  <path
                    d="M 0 -15 L 4 0 L 0 15 L -4 0 Z"
                    className="fill-[#8C5A2B] dark:fill-[#D4A359]"
                  />
                  <text
                    x="0"
                    y="-26"
                    textAnchor="middle"
                    className="fill-[#57524B] dark:fill-[#A8A095] text-[10px] font-mono font-semibold"
                  >
                    N
                  </text>
                </g>
              </svg>

              {/* Accessible HTML Landmark Marker Buttons layered over exact SVG coordinates */}
              {visibleLandmarks.map((landmark) => {
                const isSelected = selectedLandmark?.id === landmark.id;
                const leftPct = (landmark.x / 800) * 100;
                const topPct = (landmark.y / 550) * 100;
                return (
                  <button
                    key={landmark.id}
                    type="button"
                    onClick={() => setSelectedId(landmark.id)}
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                    aria-label={landmark.name[lang]}
                    aria-pressed={isSelected}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C5A2B] ${
                      isSelected
                        ? 'z-20 scale-105 bg-[#8C5A2B] dark:bg-[#D4A359] text-[#FFFFFF] dark:text-[#141210] border-[#6D441E] dark:border-[#E8C07B] shadow-md'
                        : 'z-10 bg-[#FFFFFF]/95 dark:bg-[#1E1B17]/95 text-[#181614] dark:text-[#F2EFE9] border-[#CFC7B9] dark:border-[#3D372F] hover:scale-105 hover:border-[#8C5A2B]'
                    }`}
                  >
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap max-w-[130px] sm:max-w-[170px] truncate">
                      {landmark.name[lang].split('(')[0].trim()}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Quiet Cartographic Legend Bar */}
            <div className="px-4 py-3 border-t border-[#DDD8CE] dark:border-[#2E2A24] bg-[#F7F6F2] dark:bg-[#1A1815] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57524B] dark:text-[#A8A095]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-[#8C5A2B] dark:bg-[#D4A359] inline-block" />
                  {copy.layers.defense}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-1 bg-[#4C7E96] dark:bg-[#5C9BB8] inline-block" />
                  {copy.layers.hydrology}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2.5 bg-[#CFC2A8] dark:bg-[#2F2A22] border border-[#9B886C] inline-block" />
                  {copy.layers.topography}
                </span>
              </div>
              <span className="font-mono tabular-nums text-[11px] inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-[#8C5A2B] dark:text-[#D4A359]" aria-hidden="true" />
                {mapMode === 'regional' ? '1:1.500.000' : '1:25.000'}
              </span>
            </div>
          </div>

          {/* Curatorial Geographic Dossier Panel */}
          <div className="lg:col-span-5 rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-6 sm:p-7 flex flex-col justify-between">
            {selectedLandmark ? (
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                  <span>{selectedLandmark.coordinates}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {copy.elevationLabel}: {selectedLandmark.elevation}
                  </span>
                </div>
                <h3 className="mt-2.5 text-2xl font-semibold text-[#181614] dark:text-[#F2EFE9]">
                  {selectedLandmark.name[lang]}
                </h3>
                <p className="mt-1 text-sm text-[#7A736A] dark:text-[#9C9488]">
                  {selectedLandmark.subtitle[lang]}
                </p>

                <dl className="mt-6 space-y-5 divide-y divide-[#EAE5DC] dark:divide-[#2E2A24]">
                  <div className="pt-0">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#8C5A2B] dark:text-[#D4A359]">
                      {copy.naturalLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                      {selectedLandmark.naturalCondition[lang]}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#8C5A2B] dark:text-[#D4A359]">
                      {copy.strategicLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                      {selectedLandmark.strategicRole[lang]}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="text-xs font-medium uppercase tracking-wider text-[#8C5A2B] dark:text-[#D4A359]">
                      {copy.archaeologyLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                      {selectedLandmark.archaeologicalNote[lang]}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="text-sm text-[#57524B] dark:text-[#A8A095]">{copy.selectPrompt}</p>
            )}

            {/* Quick Landmark Selector List */}
            <div className="mt-6 pt-5 border-t border-[#EAE5DC] dark:border-[#2E2A24]">
              <div className="flex flex-wrap gap-1.5">
                {visibleLandmarks.map((lm) => {
                  const active = selectedLandmark?.id === lm.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setSelectedId(lm.id)}
                      className={`px-2.5 py-1 text-xs rounded-md transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#8C5A2B] dark:bg-[#D4A359] text-white dark:text-[#141210] font-medium'
                          : 'bg-[#F1EEE8] dark:bg-[#24201B] text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                      }`}
                    >
                      {lm.name[lang].split('(')[0].trim()}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Four Pillars of Natural Conditions */}
        <div className="mt-12">
          <h3 className="text-sm font-medium uppercase tracking-widest text-[#57524B] dark:text-[#A8A095] mb-5 font-sans">
            {copy.naturalFactorsHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NATURAL_FACTORS.map((factor) => (
              <article
                key={factor.id}
                className="rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-5"
              >
                <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-[#EAE5DC] dark:border-[#2E2A24]">
                  <span className="text-xl font-semibold font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                    {factor.metric}
                  </span>
                  <span className="text-xs text-[#7A736A] dark:text-[#8E867B] text-right">
                    {factor.unit[lang]}
                  </span>
                </div>
                <h4 className="mt-3 text-base font-semibold text-[#181614] dark:text-[#F2EFE9] font-serif">
                  {factor.title[lang]}
                </h4>
                <p className="mt-2 text-sm text-[#57524B] dark:text-[#A8A095] leading-relaxed">
                  {factor.description[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
