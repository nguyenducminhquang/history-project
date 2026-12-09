import { useMemo } from 'react';
import { MapPin } from 'lucide-react';
import {
  CITADEL_CROSS_SECTION,
  REGIONAL_CROSS_SECTION,
  TERRAIN_TYPES,
  TERRAIN_UI_COPY,
  type TerrainTypeId,
} from '../data/terrainTypes';
import type { Language, MapLandmark, MapLayerId, MapMode } from '../types/exhibition';
import { computeElevationProfileGeometry, getScaleBarSpec } from '../utils/mapTerrainLogic';

interface TopographicMapCanvasProps {
  lang: Language;
  mapMode: MapMode;
  activeLayers: ReadonlySet<MapLayerId>;
  visibleLandmarks: MapLandmark[];
  selectedLandmark: MapLandmark | null;
  activeTerrainId: TerrainTypeId | null;
  onSelectLandmark: (id: string) => void;
  onSelectTerrain: (id: TerrainTypeId) => void;
  layerLabels: Record<MapLayerId, string>;
  mapAriaLabel: string;
}

/**
 * Illustrated SVG Topographic Map Canvas with hypsometric elevation bands,
 * shaded karst peaks, piedmont dome hills, terraced rice deltas, braided estuaries,
 * detailed Cổ Loa hydraulic ramparts, interactive landform zone highlights,
 * and a synchronized Elevation Cross-Section strip.
 */
export function TopographicMapCanvas({
  lang,
  mapMode,
  activeLayers,
  visibleLandmarks,
  selectedLandmark,
  activeTerrainId,
  onSelectLandmark,
  onSelectTerrain,
  layerLabels,
  mapAriaLabel,
}: TopographicMapCanvasProps) {
  const terrainUi = TERRAIN_UI_COPY[lang];
  const scaleSpec = getScaleBarSpec(mapMode);

  const activeTerrain = useMemo(
    () => TERRAIN_TYPES.find((t) => t.id === activeTerrainId && t.mapMode === mapMode) ?? null,
    [activeTerrainId, mapMode],
  );

  const profileSamples = mapMode === 'regional' ? REGIONAL_CROSS_SECTION : CITADEL_CROSS_SECTION;
  const profileGeom = useMemo(
    () => computeElevationProfileGeometry(profileSamples, 640, 108, 36, 18, 26),
    [profileSamples],
  );

  return (
    <div className="lg:col-span-7 relative rounded-sm border border-[#BBD3E2] dark:border-[#22394A] bg-[#F5F2E8] dark:bg-[#111D26] overflow-hidden flex flex-col shadow-xs">
      {/* Main 800×550 Illustrated Topographic Plate */}
      <div className="relative w-full aspect-[16/11] min-h-[340px]">
        <svg
          viewBox="0 0 800 550"
          className="w-full h-full block"
          role="img"
          aria-label={mapAriaLabel}
        >
          <defs>
            {/* Subtle cartographic coordinate grid */}
            <pattern id="topoGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                className="stroke-[#1C4E78]/[0.07] dark:stroke-[#63AFE6]/[0.07]"
                strokeWidth="1"
              />
            </pattern>

            {/* Terraced wet-rice paddy hatch pattern for alluvial plain */}
            <pattern
              id="ricePaddyHatch"
              width="14"
              height="10"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-12)"
            >
              <path
                d="M 0 5 L 14 5 M 7 0 L 7 5 M 0 5 L 0 10"
                fill="none"
                className="stroke-[#146356]/25 dark:stroke-[#44C0A8]/20"
                strokeWidth="0.9"
              />
            </pattern>

            {/* Sea wave texture pattern */}
            <pattern id="gulfWaves" width="28" height="16" patternUnits="userSpaceOnUse">
              <path
                d="M 2 8 Q 9 5, 16 8 T 28 8"
                fill="none"
                className="stroke-[#1C4E78]/20 dark:stroke-[#63AFE6]/18"
                strokeWidth="0.9"
              />
            </pattern>

            {/* Hypsometric terrain gradients */}
            <linearGradient id="highlandGradLight" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C9A26B" />
              <stop offset="55%" stopColor="#DDBF89" />
              <stop offset="100%" stopColor="#E9D8B4" />
            </linearGradient>
            <linearGradient id="gulfDepthGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A9D6EA" />
              <stop offset="55%" stopColor="#7BB8D8" />
              <stop offset="100%" stopColor="#569BC4" />
            </linearGradient>
            <linearGradient id="gulfDepthGradDark" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#173B52" />
              <stop offset="100%" stopColor="#0E2638" />
            </linearGradient>
          </defs>

          {/* Archival Parchment Base & Grid */}
          <rect
            x="0"
            y="0"
            width="800"
            height="550"
            className="fill-[#F5F0E3] dark:fill-[#101C25]"
          />
          <rect x="0" y="0" width="800" height="550" fill="url(#topoGrid)" />

          {mapMode === 'regional' ? (
            <g>
              {/* === 1. GULF OF TONKIN WITH BATHYMETRIC CONTOURS === */}
              <path
                d="M 642 162 C 676 205, 696 254, 678 312 C 655 372, 602 438, 520 550 L 800 550 L 800 162 Z"
                fill="url(#gulfDepthGrad)"
                className="dark:hidden"
              />
              <path
                d="M 642 162 C 676 205, 696 254, 678 312 C 655 372, 602 438, 520 550 L 800 550 L 800 162 Z"
                fill="url(#gulfDepthGradDark)"
                className="hidden dark:inline"
              />
              <path
                d="M 642 162 C 676 205, 696 254, 678 312 C 655 372, 602 438, 520 550 L 800 550 L 800 162 Z"
                fill="url(#gulfWaves)"
              />
              {/* Bathymetric depth contour curves */}
              <path
                d="M 692 208 C 718 258, 718 314, 686 376 C 655 432, 618 486, 578 550"
                fill="none"
                className="stroke-[#1C4E78]/35 dark:stroke-[#7AC0EB]/28"
                strokeWidth="1.1"
                strokeDasharray="4 4"
              />
              <path
                d="M 738 254 C 756 306, 748 368, 712 436 C 685 486, 658 518, 636 550"
                fill="none"
                className="stroke-[#1C4E78]/25 dark:stroke-[#7AC0EB]/20"
                strokeWidth="1"
              />
              {/* Coastal tidal mudflat & mangrove marsh fringe */}
              <g className="fill-[#2A7C62]/55 dark:fill-[#3DA685]/45">
                <ellipse cx="662" cy="282" rx="14" ry="5" transform="rotate(-18 662 282)" />
                <ellipse cx="648" cy="342" rx="18" ry="6" transform="rotate(-32 648 342)" />
                <ellipse cx="614" cy="402" rx="15" ry="5" transform="rotate(-38 614 402)" />
                <ellipse cx="574" cy="468" rx="16" ry="5" transform="rotate(-40 574 468)" />
              </g>

              {/* === 2. TOPOGRAPHY LAYER: HYPSOMETRIC BANDS + ILLUSTRATED LANDFORMS === */}
              {activeLayers.has('topography') && (
                <g>
                  {/* Band 1: Piedmont transition terrace (+35m – 120m) */}
                  <path
                    d="M 0 0 L 668 0 C 628 74, 576 126, 514 156 C 446 188, 372 178, 314 224 C 242 280, 188 378, 134 504 L 0 504 Z"
                    className="fill-[#EAE0C5] dark:fill-[#1F241E]"
                  />
                  {/* Band 2: Mid-highland elevation (+120m – 300m) */}
                  <path
                    d="M 0 0 L 605 0 C 562 64, 504 110, 434 134 C 362 158, 286 146, 224 196 C 154 252, 114 348, 72 444 L 0 444 Z"
                    className="fill-[#DFCA9F] dark:fill-[#2A2B21]"
                  />
                  {/* Band 3: High Karst & Mountain Core (+300m – 900m) */}
                  <path
                    d="M 0 0 L 525 0 C 488 52, 438 86, 372 104 C 304 122, 234 114, 174 156 C 110 202, 74 276, 36 352 L 0 352 Z"
                    className="fill-[#CFAF7A] dark:fill-[#383324]"
                  />

                  {/* Crisp Contour Lines with Elevation Labels */}
                  <g fill="none" strokeLinecap="round">
                    <path
                      d="M 32 346 C 94 272, 148 188, 232 146 C 316 104, 418 112, 496 64 C 534 40, 560 18, 578 0"
                      className="stroke-[#9D6A1F]/70 dark:stroke-[#C99B49]/65"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 74 438 C 134 352, 186 254, 266 202 C 346 150, 444 160, 536 112 C 584 86, 624 44, 650 0"
                      className="stroke-[#B8842E]/65 dark:stroke-[#A88240]/55"
                      strokeWidth="1.15"
                      strokeDasharray="6 4"
                    />
                    <path
                      d="M 142 508 C 204 422, 256 322, 336 266 C 414 212, 514 208, 628 156"
                      className="stroke-[#C69B4F]/60 dark:stroke-[#7F683B]/55"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Pictorial Karst Limestone Peaks (Two-tone sunlit & shaded facets) */}
                  {[
                    { x: 96, y: 98, s: 1.15 },
                    { x: 148, y: 74, s: 1.25 },
                    { x: 196, y: 102, s: 1.05 },
                    { x: 248, y: 66, s: 1.2 },
                    { x: 344, y: 62, s: 1.1 },
                    { x: 404, y: 72, s: 1.15 },
                    { x: 454, y: 60, s: 1.25 },
                    { x: 506, y: 82, s: 1.08 },
                    { x: 552, y: 112, s: 0.95 },
                    { x: 84, y: 266, s: 1.05 },
                    { x: 122, y: 312, s: 0.95 },
                  ].map((pk, idx) => (
                    <g
                      key={idx}
                      transform={`translate(${pk.x}, ${pk.y}) scale(${pk.s})`}
                    >
                      {/* Lit left face */}
                      <polygon
                        points="-18,12 0,-18 3,12"
                        className="fill-[#B58134]/75 dark:fill-[#C79844]/65"
                      />
                      {/* Shaded right face */}
                      <polygon
                        points="0,-18 18,12 3,12"
                        className="fill-[#6B5028]/70 dark:fill-[#6E5933]/80"
                      />
                      {/* Ridge highlight */}
                      <path
                        d="M -18 12 L 0 -18 L 18 12"
                        fill="none"
                        className="stroke-[#7D5016] dark:stroke-[#E5BC6A]"
                        strokeWidth="1.1"
                        strokeLinejoin="round"
                      />
                    </g>
                  ))}

                  {/* Pictorial Piedmont Dome Hills ("Đồi bát úp" around Phong Châu – Phú Thọ) */}
                  {[
                    { x: 196, y: 198, r: 22 },
                    { x: 236, y: 184, r: 24 },
                    { x: 274, y: 212, r: 20 },
                    { x: 324, y: 174, r: 22 },
                    { x: 368, y: 162, r: 19 },
                    { x: 222, y: 256, r: 18 },
                    { x: 176, y: 344, r: 18 },
                  ].map((h, idx) => (
                    <g key={idx} transform={`translate(${h.x}, ${h.y})`}>
                      <path
                        d={`M ${-h.r} 6 Q 0 ${-h.r * 0.85}, ${h.r} 6 Z`}
                        className="fill-[#98AE7B]/58 dark:fill-[#496348]/60 stroke-[#687F4E] dark:stroke-[#85A678]"
                        strokeWidth="1"
                      />
                      <path
                        d={`M ${-h.r * 0.55} 3 Q 0 ${-h.r * 0.35}, ${h.r * 0.55} 3`}
                        fill="none"
                        className="stroke-[#E3D9B7]/80 dark:stroke-[#A8C49C]/40"
                        strokeWidth="0.9"
                      />
                    </g>
                  ))}

                  {/* Upland Forest Clusters */}
                  <g className="fill-[#2F7553]/55 dark:fill-[#3D9169]/48">
                    <circle cx="170" cy="136" r="5" />
                    <circle cx="177" cy="139" r="4.5" />
                    <circle cx="384" cy="112" r="5" />
                    <circle cx="392" cy="115" r="4.2" />
                    <circle cx="526" cy="128" r="4.5" />
                    <circle cx="533" cy="131" r="4" />
                  </g>

                  {/* Elevation Index Labels */}
                  <g className="fill-[#7D5216] dark:fill-[#DFB25E] text-[9.5px] font-mono font-semibold">
                    <text x="116" y="42">+600m</text>
                    <text x="358" y="42">+450m</text>
                    <text x="206" y="156">+120m</text>
                    <text x="536" y="154">+60m</text>
                    <text x="330" y="324">+6m</text>
                  </g>
                </g>
              )}

              {/* === 3. RESOURCES LAYER: FERTILE ALLUVIAL RICE PLAINS & COPPER ORE ZONES === */}
              {activeLayers.has('resources') && (
                <g>
                  {/* Red River Alluvial Wet-Rice Delta with Paddy Pattern */}
                  <path
                    d="M 352 276 C 414 236, 548 242, 616 302 C 626 358, 568 416, 464 414 C 378 412, 326 352, 352 276 Z"
                    className="fill-[#3E9C73]/22 dark:fill-[#2D805E]/28"
                  />
                  <path
                    d="M 352 276 C 414 236, 548 242, 616 302 C 626 358, 568 416, 464 414 C 378 412, 326 352, 352 276 Z"
                    fill="url(#ricePaddyHatch)"
                    className="stroke-[#146356]/70 dark:stroke-[#44C0A8]/65"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />

                  {/* Ma River Alluvial Basin */}
                  <ellipse
                    cx="422"
                    cy="458"
                    rx="78"
                    ry="40"
                    className="fill-[#3E9C73]/20 dark:fill-[#2D805E]/26"
                  />
                  <ellipse
                    cx="422"
                    cy="458"
                    rx="78"
                    ry="40"
                    fill="url(#ricePaddyHatch)"
                    className="stroke-[#146356]/65 dark:stroke-[#44C0A8]/60"
                    strokeWidth="1.15"
                    strokeDasharray="3 3"
                  />

                  {/* Northern Copper-Tin Ore District */}
                  <circle
                    cx="472"
                    cy="98"
                    r="42"
                    className="fill-[#D49428]/22 dark:fill-[#E8B857]/20 stroke-[#B87D1E] dark:stroke-[#E8B857]"
                    strokeWidth="1.3"
                    strokeDasharray="2 3"
                  />
                  <text
                    x="472"
                    y="128"
                    textAnchor="middle"
                    className="fill-[#8A5A12] dark:fill-[#F2CB78] text-[9px] font-mono font-semibold"
                  >
                    Cu · Sn
                  </text>
                </g>
              )}

              {/* === 4. HYDROLOGY LAYER: DOUBLE-BANKED RIVERS & DISTRIBUTARIES === */}
              {activeLayers.has('hydrology') && (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                  {/* Main Red River (Sông Thao / Sông Hồng) outer + glint */}
                  <path
                    d="M 68 38 C 152 108, 224 164, 296 196 C 370 228, 434 246, 488 266 C 540 286, 594 336, 656 382"
                    className="stroke-[#1B6896] dark:stroke-[#3D99CF]"
                    strokeWidth="6.2"
                  />
                  <path
                    d="M 68 38 C 152 108, 224 164, 296 196 C 370 228, 434 246, 488 266 C 540 286, 594 336, 656 382"
                    className="stroke-[#8ED2F4] dark:stroke-[#8CD4F8]"
                    strokeWidth="1.6"
                    opacity="0.7"
                  />
                  {/* Red River secondary delta distributary */}
                  <path
                    d="M 488 266 C 522 318, 548 362, 596 420"
                    className="stroke-[#297DAE] dark:stroke-[#54AFE2]"
                    strokeWidth="2.8"
                  />

                  {/* Sông Đà tributary */}
                  <path
                    d="M 46 218 C 138 220, 222 222, 296 196"
                    className="stroke-[#2579AA] dark:stroke-[#4EA8DC]"
                    strokeWidth="3.8"
                  />
                  <path
                    d="M 46 218 C 138 220, 222 222, 296 196"
                    className="stroke-[#9AD8F6] dark:stroke-[#92D7F8]"
                    strokeWidth="1.1"
                    opacity="0.65"
                  />

                  {/* Sông Lô tributary */}
                  <path
                    d="M 284 20 C 296 92, 292 144, 296 196"
                    className="stroke-[#2579AA] dark:stroke-[#4EA8DC]"
                    strokeWidth="3.2"
                  />

                  {/* Sông Cầu – Hoàng Giang – Bạch Đằng loop */}
                  <path
                    d="M 412 46 C 446 138, 478 206, 492 256 C 548 258, 610 272, 682 298"
                    className="stroke-[#1E6E9E] dark:stroke-[#4DA8DB]"
                    strokeWidth="3.6"
                  />
                  <path
                    d="M 412 46 C 446 138, 478 206, 492 256 C 548 258, 610 272, 682 298"
                    className="stroke-[#9AD8F6] dark:stroke-[#92D7F8]"
                    strokeWidth="1"
                    opacity="0.6"
                  />

                  {/* Sông Mã southern river */}
                  <path
                    d="M 152 396 C 262 424, 355 446, 416 454 C 468 462, 518 476, 566 494"
                    className="stroke-[#297DAE] dark:stroke-[#54AFE2]"
                    strokeWidth="3.5"
                  />

                  {/* Crisp River Labels */}
                  <g className="fill-[#134A70] dark:fill-[#8CD0F5] text-[10px] font-serif italic" stroke="none">
                    <text x="150" y="210">S. Đà</text>
                    <text x="304" y="106">S. Lô</text>
                    <text x="536" y="330">S. Hồng</text>
                    <text x="562" y="256">S. Cầu</text>
                    <text x="278" y="454">S. Mã</text>
                  </g>
                </g>
              )}

              {/* === 5. DEFENSE LAYER: ÂU LẠC REALM FRONTIER & STRATEGIC AXES === */}
              {activeLayers.has('defense') && (
                <g fill="none">
                  <path
                    d="M 178 135 C 285 52, 470 32, 608 118 C 675 162, 705 245, 688 320 C 655 405, 565 495, 435 512 C 305 525, 210 462, 165 365 C 132 295, 138 188, 178 135 Z"
                    className="stroke-[#B33224] dark:stroke-[#EE6E5E]"
                    strokeWidth="2.2"
                    strokeDasharray="7 5"
                  />
                  {/* Strategic corridors to Cổ Loa */}
                  <path
                    d="M 292 192 Q 395 215 486 254"
                    className="stroke-[#B87D1E] dark:stroke-[#E8B857]"
                    strokeWidth="2.2"
                    strokeDasharray="3 3"
                  />
                  <path
                    d="M 472 102 Q 492 178 492 248"
                    className="stroke-[#B87D1E] dark:stroke-[#E8B857]"
                    strokeWidth="2.2"
                    strokeDasharray="3 3"
                  />
                  {/* Mini spiral Co Loa citadel emblem */}
                  <circle
                    cx="492"
                    cy="256"
                    r="11"
                    className="stroke-[#B33224] dark:stroke-[#EE6E5E] fill-[#B33224]/15"
                    strokeWidth="1.6"
                  />
                </g>
              )}

              {/* Sea label */}
              <text
                x="714"
                y="434"
                className="fill-[#144468] dark:fill-[#8ACBF0] text-[12px] font-serif italic font-medium"
                textAnchor="middle"
              >
                {lang === 'vi' ? 'Vịnh Bắc Bộ' : lang === 'fr' ? 'Golfe du Tonkin' : 'Gulf of Tonkin'}
              </text>
            </g>
          ) : (
            /* === CITADEL MAP: CỔ LOA MICRO-TOPOGRAPHY, MOUNDS & HYDRAULIC MOATS === */
            <g>
              {/* Surrounding wet-rice floodplain */}
              <rect x="0" y="0" width="800" height="550" fill="url(#ricePaddyHatch)" opacity="0.55" />

              {/* Topography Layer: Elevated Pleistocene Mounds ("Gò đồi cổ") + Contour Rings */}
              {activeLayers.has('topography') && (
                <g>
                  {/* +5m outer river-terrace skirt */}
                  <ellipse
                    cx="402"
                    cy="256"
                    rx="332"
                    ry="224"
                    className="fill-[#EFE7CF] dark:fill-[#17211D] stroke-[#C2A466]/55 dark:stroke-[#4F5943]"
                    strokeWidth="1"
                    strokeDasharray="5 4"
                  />
                  {/* +7m outer mound contour */}
                  <ellipse
                    cx="396"
                    cy="252"
                    rx="288"
                    ry="194"
                    className="fill-[#E7DBB8] dark:fill-[#1F2721] stroke-[#B8934A]/65 dark:stroke-[#636C4B]"
                    strokeWidth="1.2"
                  />
                  {/* +10m middle terrace contour */}
                  <ellipse
                    cx="402"
                    cy="248"
                    rx="202"
                    ry="134"
                    className="fill-[#DCC89A] dark:fill-[#292F24] stroke-[#A87D32]/70 dark:stroke-[#7D7D4E]"
                    strokeWidth="1.2"
                  />
                  {/* +14m royal inner high terrace */}
                  <ellipse
                    cx="400"
                    cy="248"
                    rx="102"
                    ry="74"
                    className="fill-[#D0B47B] dark:fill-[#363726] stroke-[#966820]/80 dark:stroke-[#A89250]"
                    strokeWidth="1.3"
                  />

                  {/* Natural hillocks incorporated into rampart shoulders */}
                  {[
                    { cx: 215, cy: 162, rx: 32, ry: 20 },
                    { cx: 562, cy: 142, rx: 36, ry: 22 },
                    { cx: 616, cy: 292, rx: 28, ry: 22 },
                    { cx: 212, cy: 326, rx: 30, ry: 18 },
                  ].map((m, idx) => (
                    <ellipse
                      key={idx}
                      cx={m.cx}
                      cy={m.cy}
                      rx={m.rx}
                      ry={m.ry}
                      className="fill-[#C5A467]/45 dark:fill-[#49462C]/55 stroke-[#9D7633]/65 dark:stroke-[#B59A54]/55"
                      strokeWidth="1"
                      strokeDasharray="2 2"
                    />
                  ))}

                  {/* Elevation benchmark annotations */}
                  <g className="fill-[#7C591E] dark:fill-[#DFBB6B] text-[10px] font-mono font-semibold">
                    <text x="98" y="138">+5m</text>
                    <text x="150" y="148">+7m</text>
                    <text x="234" y="172">+10m</text>
                    <text x="476" y="196">+14m</text>
                  </g>
                </g>
              )}

              {/* Hydrology Layer: Hoang Giang River, Dam Ca Lagoon & Triple Moats */}
              {activeLayers.has('hydrology') && (
                <g>
                  {/* Outer moat ring */}
                  <path
                    d="M 155 245 C 148 130, 275 68, 430 75 C 585 82, 675 155, 658 265 C 642 365, 535 422, 392 418 C 250 414, 162 348, 155 245 Z"
                    fill="none"
                    className="stroke-[#1E6E9E]/85 dark:stroke-[#3D98CE]/75"
                    strokeWidth="18"
                  />
                  <path
                    d="M 155 245 C 148 130, 275 68, 430 75 C 585 82, 675 155, 658 265 C 642 365, 535 422, 392 418 C 250 414, 162 348, 155 245 Z"
                    fill="none"
                    className="stroke-[#8FD2F4]/65 dark:stroke-[#8CD4F8]/45"
                    strokeWidth="3"
                    strokeDasharray="12 10"
                  />

                  {/* Middle moat ring */}
                  <path
                    d="M 228 242 C 232 162, 315 128, 412 135 C 515 142, 578 192, 565 268 C 552 342, 468 372, 388 368 C 295 362, 224 316, 228 242 Z"
                    fill="none"
                    className="stroke-[#1E6E9E]/80 dark:stroke-[#3D98CE]/70"
                    strokeWidth="12"
                  />

                  {/* Inner rectangular moat */}
                  <rect
                    x="332"
                    y="202"
                    width="136"
                    height="94"
                    rx="6"
                    fill="none"
                    className="stroke-[#1A628C]/90 dark:stroke-[#54B0E3]/80"
                    strokeWidth="9"
                  />

                  {/* Dam Ca Naval Lagoon with reed shore */}
                  <ellipse
                    cx="415"
                    cy="392"
                    rx="72"
                    ry="31"
                    className="fill-[#2A87AD]/88 dark:fill-[#226E91]/88 stroke-[#185B7C] dark:stroke-[#6BC2EE]"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 378 390 Q 402 385, 426 390 M 396 401 Q 418 397, 440 401"
                    fill="none"
                    className="stroke-[#B4E4FA]/75"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />

                  {/* Hoang Giang River passing south */}
                  <path
                    d="M 24 468 C 165 448, 295 452, 422 444 C 545 436, 668 456, 778 430"
                    fill="none"
                    className="stroke-[#1C6B9B] dark:stroke-[#3F9AD0]"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 24 468 C 165 448, 295 452, 422 444 C 545 436, 668 456, 778 430"
                    fill="none"
                    className="stroke-[#9AD9F6]/70"
                    strokeWidth="2.4"
                    strokeDasharray="16 14"
                    strokeLinecap="round"
                  />

                  {/* South Watergate Canal linking Hoang Giang -> Dam Ca -> Moats */}
                  <path
                    d="M 420 444 L 415 392 L 400 296"
                    fill="none"
                    className="stroke-[#1C6B9B] dark:stroke-[#4DA8DB]"
                    strokeWidth="8"
                  />
                  <text
                    x="656"
                    y="476"
                    className="fill-[#134A70] dark:fill-[#8CD0F5] text-[12px] font-serif italic font-medium"
                    textAnchor="middle"
                  >
                    {lang === 'vi' ? 'Sông Hoàng Giang' : 'Hoang Giang River'}
                  </text>
                </g>
              )}

              {/* Defense Layer: Beveled 3-Ring Rammed-Earth Ramparts + 18 Inner Bastions */}
              {activeLayers.has('defense') && (
                <g fill="none">
                  {/* Outer Rampart base + bright crest */}
                  <path
                    d="M 168 245 C 162 142, 282 82, 428 89 C 574 96, 660 162, 644 264 C 628 355, 526 408, 392 404 C 258 400, 174 338, 168 245 Z"
                    className="stroke-[#8F5B14] dark:stroke-[#A87A2C]"
                    strokeWidth="9.5"
                  />
                  <path
                    d="M 168 245 C 162 142, 282 82, 428 89 C 574 96, 660 162, 644 264 C 628 355, 526 408, 392 404 C 258 400, 174 338, 168 245 Z"
                    className="stroke-[#D49B3D] dark:stroke-[#F0C46B]"
                    strokeWidth="4.2"
                  />

                  {/* Middle Rampart base + crest */}
                  <path
                    d="M 240 242 C 244 172, 320 140, 412 147 C 505 154, 564 198, 552 266 C 540 332, 462 359, 388 355 C 304 350, 236 308, 240 242 Z"
                    className="stroke-[#9E4917] dark:stroke-[#B86A2E]"
                    strokeWidth="8.2"
                  />
                  <path
                    d="M 240 242 C 244 172, 320 140, 412 147 C 505 154, 564 198, 552 266 C 540 332, 462 359, 388 355 C 304 350, 236 308, 240 242 Z"
                    className="stroke-[#DC7B34] dark:stroke-[#F4A662]"
                    strokeWidth="3.6"
                  />

                  {/* Inner Citadel Keep + Projecting Bastions (Hỏa hồi) */}
                  <rect
                    x="342"
                    y="212"
                    width="116"
                    height="74"
                    rx="2"
                    className="stroke-[#B33224] dark:stroke-[#EE6E5E] fill-[#B33224]/15 dark:fill-[#EE6E5E]/16"
                    strokeWidth="5.2"
                  />
                  {/* Projecting bastion notches along Thành Nội */}
                  <g className="fill-[#B33224] dark:fill-[#EE6E5E]">
                    {[358, 382, 406, 430, 446].map((bx) => (
                      <g key={bx}>
                        <rect x={bx - 3} y="206" width="6" height="5" />
                        <rect x={bx - 3} y="287" width="6" height="5" />
                      </g>
                    ))}
                    {[226, 246, 266].map((by) => (
                      <g key={by}>
                        <rect x="336" y={by - 3} width="5" height="6" />
                        <rect x="459" y={by - 3} width="5" height="6" />
                      </g>
                    ))}
                  </g>
                </g>
              )}

              {/* Resources Layer: Cau Vuc Bronze Foundry & Internal Cultivated Fields */}
              {activeLayers.has('resources') && (
                <g>
                  <circle
                    cx="545"
                    cy="358"
                    r="40"
                    className="fill-[#D49428]/24 dark:fill-[#E8B857]/22 stroke-[#B87D1E] dark:stroke-[#E8B857]"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx="400"
                    cy="248"
                    r="24"
                    className="fill-[#146356]/22 dark:fill-[#44C0A8]/22 stroke-[#146356] dark:stroke-[#44C0A8]"
                    strokeWidth="1.2"
                    strokeDasharray="2 2"
                  />
                </g>
              )}
            </g>
          )}

          {/* === ACTIVE LANDFORM ZONE HIGHLIGHT OVERLAY === */}
          {activeTerrain && (
            <g className="pointer-events-none">
              <path
                d={activeTerrain.highlight.outlinePath}
                className="fill-[#B33224]/14 dark:fill-[#E8B857]/16 stroke-[#B33224] dark:stroke-[#E8B857]"
                strokeWidth="2.4"
                strokeDasharray="8 5"
              />
              <circle
                cx={activeTerrain.highlight.cx}
                cy={activeTerrain.highlight.cy}
                r="6"
                className="fill-[#B33224]/35 dark:fill-[#E8B857]/40"
              />
            </g>
          )}

          {/* === CARTOGRAPHIC FRAME TICKS (LATITUDE / LONGITUDE) === */}
          <g className="fill-[#4E6475] dark:fill-[#8AA6B8] text-[9px] font-mono">
            {mapMode === 'regional' ? (
              <>
                <text x="10" y="96">22°N</text>
                <text x="10" y="274">21°N</text>
                <text x="10" y="458">20°N</text>
                <text x="220" y="542">105°E</text>
                <text x="488" y="542">106°E</text>
              </>
            ) : (
              <>
                <text x="10" y="138">21°07′N</text>
                <text x="10" y="400">21°05′N</text>
                <text x="380" y="542">105°52′E</text>
              </>
            )}
          </g>

          {/* === 8-POINT CARTOGRAPHIC COMPASS ROSE === */}
          <g transform="translate(744, 54)">
            <circle
              r="24"
              className="fill-[#FBF8F1]/92 dark:fill-[#13222E]/92 stroke-[#9AB8CC] dark:stroke-[#325066]"
              strokeWidth="1.2"
            />
            <circle
              r="18"
              fill="none"
              className="stroke-[#C6DAE6] dark:stroke-[#243B4D]"
              strokeWidth="0.8"
            />
            {/* East-West needle */}
            <path d="M -14 0 L 0 -3 L 14 0 L 0 3 Z" className="fill-[#1C4E78]/45 dark:fill-[#63AFE6]/45" />
            {/* North-South needle */}
            <path d="M 0 -17 L 4 0 L 0 0 L -4 0 Z" className="fill-[#B33224] dark:fill-[#EE6E5E]" />
            <path d="M 0 17 L 4 0 L 0 0 L -4 0 Z" className="fill-[#1C4E78] dark:fill-[#63AFE6]" />
            <text
              x="0"
              y="-28"
              textAnchor="middle"
              className="fill-[#B33224] dark:fill-[#EE6E5E] text-[10px] font-mono font-bold"
            >
              N
            </text>
          </g>

          {/* === GRAPHIC CARTOGRAPHIC SCALE BAR (BOTTOM-LEFT) === */}
          <g transform="translate(22, 506)">
            <rect
              x="-6"
              y="-12"
              width="174"
              height="30"
              rx="3"
              className="fill-[#FBF8F1]/92 dark:fill-[#13222E]/92 stroke-[#BBD3E2] dark:stroke-[#284254]"
              strokeWidth="1"
            />
            <rect x="0" y="4" width="22" height="5" className="fill-[#1C4E78] dark:fill-[#63AFE6]" />
            <rect x="22" y="4" width="22" height="5" className="fill-[#FBF8F1] dark:fill-[#13222E] stroke-[#1C4E78] dark:stroke-[#63AFE6]" strokeWidth="0.8" />
            <rect x="44" y="4" width="22" height="5" className="fill-[#1C4E78] dark:fill-[#63AFE6]" />
            <rect x="66" y="4" width="22" height="5" className="fill-[#FBF8F1] dark:fill-[#13222E] stroke-[#1C4E78] dark:stroke-[#63AFE6]" strokeWidth="0.8" />
            <text x="0" y="0" className="fill-[#334A5C] dark:fill-[#B5CAD9] text-[8.5px] font-mono">0</text>
            <text x="88" y="0" textAnchor="end" className="fill-[#334A5C] dark:fill-[#B5CAD9] text-[8.5px] font-mono font-semibold">
              {scaleSpec.barLabel}
            </text>
            <text x="95" y="10" className="fill-[#5E7485] dark:fill-[#8AA6B8] text-[8px] font-mono">
              {scaleSpec.ratioText}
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
              onClick={() => onSelectLandmark(landmark.id)}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              aria-label={landmark.name[lang]}
              aria-pressed={isSelected}
              className={`absolute -translate-x-1/2 -translate-y-1/2 group flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C4E78] ${
                isSelected
                  ? 'z-20 scale-105 bg-[#B33224] dark:bg-[#E8B857] text-[#FFFFFF] dark:text-[#10161B] border-[#8A2217] dark:border-[#F5D283] shadow-md'
                  : 'z-10 bg-[#FFFFFF]/95 dark:bg-[#13222E]/95 text-[#13222E] dark:text-[#EEF4F8] border-[#9EC0D4] dark:border-[#2E4B60] hover:scale-105 hover:border-[#B33224] dark:hover:border-[#E8B857]'
              }`}
            >
              <MapPin
                className={`w-3.5 h-3.5 shrink-0 ${isSelected ? '' : 'text-[#1C4E78] dark:text-[#63AFE6]'}`}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap max-w-[125px] sm:max-w-[165px] truncate">
                {landmark.name[lang].split('(')[0].trim()}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Topographic Elevation Cross-Section Profile */}
      <div className="px-4 py-3.5 border-t border-[#C6DAE6] dark:border-[#22394A] bg-[#FBF9F2] dark:bg-[#121F2A]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#1C4E78] dark:text-[#63AFE6]">
            {mapMode === 'regional' ? terrainUi.profileRegionalTitle : terrainUi.profileCitadelTitle}
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <svg
            viewBox="0 0 640 108"
            className="w-full min-w-[420px] h-[94px] block"
            role="img"
            aria-label={
              mapMode === 'regional'
                ? terrainUi.profileRegionalTitle
                : terrainUi.profileCitadelTitle
            }
          >
            <defs>
              <linearGradient id="profileAreaGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B87D1E" stopOpacity="0.4" />
                <stop offset="65%" stopColor="#146356" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#1C4E78" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            {/* Reference elevation grid lines */}
            <line x1="24" y1="22" x2="616" y2="22" className="stroke-[#1C4E78]/12 dark:stroke-[#63AFE6]/15" strokeDasharray="3 3" />
            <line x1="24" y1="52" x2="616" y2="52" className="stroke-[#1C4E78]/12 dark:stroke-[#63AFE6]/15" strokeDasharray="3 3" />
            <line x1="24" y1="82" x2="616" y2="82" className="stroke-[#1C4E78]/28 dark:stroke-[#63AFE6]/28" />

            {/* Filled topographic profile area & curve */}
            <path d={profileGeom.areaPath} fill="url(#profileAreaGrad)" />
            <path
              d={profileGeom.linePath}
              fill="none"
              className="stroke-[#B87D1E] dark:stroke-[#E8B857]"
              strokeWidth="2.2"
              strokeLinecap="round"
            />

            {/* Interactive elevation nodes */}
            {profileGeom.points.map((pt, idx) => {
              const sample = profileSamples[idx];
              const isHighlighted = activeTerrainId === pt.terrainId;
              return (
                <g
                  key={pt.id}
                  className="cursor-pointer"
                  onClick={() => onSelectTerrain(pt.terrainId)}
                >
                  <line
                    x1={pt.x}
                    y1={pt.y}
                    x2={pt.x}
                    y2="82"
                    className={
                      isHighlighted
                        ? 'stroke-[#B33224] dark:stroke-[#EE6E5E]'
                        : 'stroke-[#1C4E78]/25 dark:stroke-[#63AFE6]/25'
                    }
                    strokeWidth={isHighlighted ? '1.5' : '1'}
                    strokeDasharray="2 2"
                  />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHighlighted ? '5.5' : '4'}
                    className={
                      isHighlighted
                        ? 'fill-[#B33224] dark:fill-[#EE6E5E] stroke-[#FFFFFF] dark:stroke-[#101A22]'
                        : 'fill-[#1C4E78] dark:fill-[#63AFE6] stroke-[#FFFFFF] dark:stroke-[#101A22]'
                    }
                    strokeWidth="1.6"
                  />
                  <text
                    x={pt.x}
                    y={Math.max(12, pt.y - 9)}
                    textAnchor="middle"
                    className={`text-[9.5px] font-mono tabular-nums font-semibold ${
                      isHighlighted
                        ? 'fill-[#B33224] dark:fill-[#EE6E5E]'
                        : 'fill-[#7C5314] dark:fill-[#E8B857]'
                    }`}
                  >
                    {pt.elevationLabel}
                  </text>
                  <text
                    x={pt.x}
                    y="98"
                    textAnchor="middle"
                    className={`text-[10px] font-medium ${
                      isHighlighted
                        ? 'fill-[#13222E] dark:fill-[#FFFFFF] font-semibold'
                        : 'fill-[#486071] dark:fill-[#9CB3C4]'
                    }`}
                  >
                    {sample.label[lang]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Polychrome Cartographic Legend Bar */}
      <div className="px-4 py-2.5 border-t border-[#C6DAE6] dark:border-[#22394A] bg-[#F2F7FA] dark:bg-[#0F1B24] flex flex-wrap items-center justify-between gap-3 text-xs text-[#445968] dark:text-[#A4B9C9]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 bg-[#B33224] dark:bg-[#EE6E5E] inline-block" />
            {layerLabels.defense}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-1 bg-[#1E6E9E] dark:bg-[#4DA8DB] inline-block" />
            {layerLabels.hydrology}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-2.5 bg-[#D8C194] dark:bg-[#333023] border border-[#B87D1E] inline-block" />
            {layerLabels.topography}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-2.5 bg-[#3E9C73]/35 border border-[#146356] dark:border-[#44C0A8] inline-block" />
            {layerLabels.resources}
          </span>
        </div>
      </div>
    </div>
  );
}
