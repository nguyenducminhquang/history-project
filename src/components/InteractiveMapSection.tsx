import { useMemo, useState } from 'react';
import { Layers, Mountain, Shield, Waves } from 'lucide-react';
import { MAP_LANDMARKS, NATURAL_FACTORS, UI_COPY } from '../data/content';
import {
  TERRAIN_TYPES,
  TERRAIN_UI_COPY,
  type TerrainTypeId,
} from '../data/terrainTypes';
import type { Language, MapLayerId, MapMode } from '../types/exhibition';
import { filterMapLandmarks, toggleMapLayer } from '../utils/exhibitionLogic';
import {
  resolveTerrainSelection,
  syncTerrainForMapMode,
} from '../utils/mapTerrainLogic';
import { TerrainIllustration } from './TerrainIllustration';
import { TopographicMapCanvas } from './TopographicMapCanvas';

interface InteractiveMapSectionProps {
  lang: Language;
}

const ALL_LAYERS: MapLayerId[] = ['topography', 'hydrology', 'defense', 'resources'];

export function InteractiveMapSection({ lang }: InteractiveMapSectionProps) {
  const copy = UI_COPY[lang].mapSection;
  const terrainUi = TERRAIN_UI_COPY[lang];
  const [mapMode, setMapMode] = useState<MapMode>('regional');
  const [activeLayers, setActiveLayers] = useState<Set<MapLayerId>>(
    () => new Set<MapLayerId>(ALL_LAYERS),
  );
  const [selectedId, setSelectedId] = useState<string>('co-loa-regional');
  const [activeTerrainId, setActiveTerrainId] = useState<TerrainTypeId | null>('karst-highlands');

  const visibleLandmarks = useMemo(
    () => filterMapLandmarks(MAP_LANDMARKS, mapMode, activeLayers),
    [mapMode, activeLayers],
  );

  const selectedLandmark = useMemo(() => {
    const exact = visibleLandmarks.find((l) => l.id === selectedId);
    if (exact) return exact;
    return visibleLandmarks[0] ?? MAP_LANDMARKS.find((l) => l.mapMode === mapMode) ?? null;
  }, [visibleLandmarks, selectedId, mapMode]);

  const activeTerrain = useMemo(
    () => TERRAIN_TYPES.find((t) => t.id === activeTerrainId) ?? TERRAIN_TYPES[0],
    [activeTerrainId],
  );

  const handleModeChange = (mode: MapMode) => {
    setMapMode(mode);
    setActiveTerrainId((prev) => syncTerrainForMapMode(TERRAIN_TYPES, prev, mode));
    const first =
      MAP_LANDMARKS.find((l) => l.mapMode === mode && activeLayers.has(l.layer)) ??
      MAP_LANDMARKS.find((l) => l.mapMode === mode);
    if (first) setSelectedId(first.id);
  };

  const handleToggleLayer = (layer: MapLayerId) => {
    setActiveLayers((prev) => toggleMapLayer(prev, layer));
  };

  const handleSelectTerrain = (terrainId: TerrainTypeId) => {
    const res = resolveTerrainSelection(TERRAIN_TYPES, activeTerrainId, terrainId);
    setActiveTerrainId(res.nextTerrainId);
    if (res.targetMapMode && res.targetMapMode !== mapMode) {
      setMapMode(res.targetMapMode);
    }
    const spec = TERRAIN_TYPES.find((t) => t.id === terrainId);
    if (spec && !activeLayers.has(spec.relatedLayer)) {
      setActiveLayers((prev) => {
        const next = new Set(prev);
        next.add(spec.relatedLayer);
        return next;
      });
    }
    if (res.targetLandmarkId) {
      setSelectedId(res.targetLandmarkId);
    }
  };

  const layerIcons: Record<MapLayerId, typeof Mountain> = {
    topography: Mountain,
    hydrology: Waves,
    defense: Shield,
    resources: Layers,
  };

  const layerStyles: Record<MapLayerId, { active: string; icon: string }> = {
    topography: {
      active:
        'border-[#B87D1E] dark:border-[#E8B857] bg-[#B87D1E]/14 dark:bg-[#E8B857]/18 text-[#6E470A] dark:text-[#F5D68E]',
      icon: 'text-[#B87D1E] dark:text-[#E8B857]',
    },
    hydrology: {
      active:
        'border-[#1C4E78] dark:border-[#63AFE6] bg-[#1C4E78]/14 dark:bg-[#63AFE6]/18 text-[#103454] dark:text-[#A5D3F5]',
      icon: 'text-[#1C4E78] dark:text-[#63AFE6]',
    },
    defense: {
      active:
        'border-[#B33224] dark:border-[#EE6E5E] bg-[#B33224]/14 dark:bg-[#EE6E5E]/18 text-[#801E14] dark:text-[#F8ADA3]',
      icon: 'text-[#B33224] dark:text-[#EE6E5E]',
    },
    resources: {
      active:
        'border-[#146356] dark:border-[#44C0A8] bg-[#146356]/14 dark:bg-[#44C0A8]/18 text-[#0D4A40] dark:text-[#8EE0CE]',
      icon: 'text-[#146356] dark:text-[#44C0A8]',
    },
  };

  const factorAccents = [
    {
      bar: 'border-t-2 border-t-[#146356] dark:border-t-[#44C0A8]',
      metric: 'text-[#146356] dark:text-[#44C0A8]',
    },
    {
      bar: 'border-t-2 border-t-[#1C4E78] dark:border-t-[#63AFE6]',
      metric: 'text-[#1C4E78] dark:text-[#63AFE6]',
    },
    {
      bar: 'border-t-2 border-t-[#B87D1E] dark:border-t-[#E8B857]',
      metric: 'text-[#B87D1E] dark:text-[#E8B857]',
    },
    {
      bar: 'border-t-2 border-t-[#B33224] dark:border-t-[#EE6E5E]',
      metric: 'text-[#B33224] dark:text-[#EE6E5E]',
    },
  ];

  return (
    <section
      id="map"
      className="py-16 lg:py-24 border-t border-[#C6DAE6] dark:border-[#1E3240] bg-[#EAF2F7] dark:bg-[#0D1720]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#1C4E78] dark:text-[#63AFE6] mb-2.5">
            {copy.kicker}
          </p>
          <h2 className="text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#13222E] dark:text-[#EEF4F8] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-3.5 text-base text-[#445968] dark:text-[#A4B9C9] leading-relaxed">
            {copy.lead}
          </p>
        </div>

        {/* Map Mode Switcher + Data Layer Toggles */}
        <div className="flex flex-col gap-3.5 mb-6 pb-5 border-b border-[#C6DAE6] dark:border-[#1E3240]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={copy.title}
              className="inline-flex flex-wrap p-1 rounded-lg bg-[#D8E7F0] dark:bg-[#152430]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mapMode === 'regional'}
                onClick={() => handleModeChange('regional')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mapMode === 'regional'
                    ? 'bg-[#1C4E78] dark:bg-[#5BA4DF] text-[#FFFFFF] dark:text-[#0B151D] shadow-sm'
                    : 'text-[#3F5768] dark:text-[#9EB6C8] hover:text-[#13222E] dark:hover:text-[#EEF4F8]'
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
                    ? 'bg-[#1C4E78] dark:bg-[#5BA4DF] text-[#FFFFFF] dark:text-[#0B151D] shadow-sm'
                    : 'text-[#3F5768] dark:text-[#9EB6C8] hover:text-[#13222E] dark:hover:text-[#EEF4F8]'
                }`}
              >
                {copy.citadelTab}
              </button>
            </div>
          </div>

          {/* Interactive Map Layers — Color-Coded Single Row */}
          <div className="flex flex-wrap items-center gap-2" aria-label={copy.layersHeading}>
            <span className="text-xs font-medium text-[#52697A] dark:text-[#8CA4B5] mr-1">
              {copy.layersHeading}:
            </span>
            {ALL_LAYERS.map((layer) => {
              const Icon = layerIcons[layer];
              const enabled = activeLayers.has(layer);
              const pal = layerStyles[layer];
              return (
                <button
                  key={layer}
                  type="button"
                  aria-pressed={enabled}
                  onClick={() => handleToggleLayer(layer)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    enabled
                      ? pal.active
                      : 'border-[#C1D5E2] dark:border-[#24394A] bg-transparent text-[#647A8A] dark:text-[#7891A3] hover:border-[#8BAAC0]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${enabled ? pal.icon : ''}`} aria-hidden="true" />
                  <span>{copy.layers[layer]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Interactive Map + Curatorial Inspector Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <TopographicMapCanvas
            lang={lang}
            mapMode={mapMode}
            activeLayers={activeLayers}
            visibleLandmarks={visibleLandmarks}
            selectedLandmark={selectedLandmark}
            activeTerrainId={activeTerrainId}
            onSelectLandmark={setSelectedId}
            onSelectTerrain={handleSelectTerrain}
            layerLabels={copy.layers}
            mapAriaLabel={mapMode === 'regional' ? copy.regionalTab : copy.citadelTab}
          />

          {/* Curatorial Geographic Dossier Panel — Hairline Editorial Framing */}
          <div className="lg:col-span-5 lg:pl-6 lg:border-l border-[#C6DAE6] dark:border-[#1E3240] flex flex-col justify-between py-1">
            {selectedLandmark ? (
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono tabular-nums text-[#1C4E78] dark:text-[#63AFE6]">
                  <span>{selectedLandmark.coordinates}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#B87D1E] dark:text-[#E8B857]">
                    {copy.elevationLabel}: {selectedLandmark.elevation}
                  </span>
                </div>
                <h3 className="mt-2.5 text-2xl sm:text-3xl font-semibold text-[#13222E] dark:text-[#EEF4F8]">
                  {selectedLandmark.name[lang]}
                </h3>
                <p className="mt-1 text-sm font-serif italic text-[#4E6475] dark:text-[#96AEC0]">
                  {selectedLandmark.subtitle[lang]}
                </p>

                <dl className="mt-6 space-y-5 divide-y divide-[#C6DAE6] dark:divide-[#1E3240]">
                  <div className="pt-0">
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[#146356] dark:text-[#44C0A8]">
                      {copy.naturalLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#2C3E4C] dark:text-[#CAD9E5] leading-relaxed">
                      {selectedLandmark.naturalCondition[lang]}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[#B33224] dark:text-[#EE6E5E]">
                      {copy.strategicLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#2C3E4C] dark:text-[#CAD9E5] leading-relaxed">
                      {selectedLandmark.strategicRole[lang]}
                    </dd>
                  </div>

                  <div className="pt-4">
                    <dt className="text-xs font-medium uppercase tracking-[0.14em] text-[#B87D1E] dark:text-[#E8B857]">
                      {copy.archaeologyLabel}
                    </dt>
                    <dd className="mt-1.5 text-sm text-[#2C3E4C] dark:text-[#CAD9E5] leading-relaxed">
                      {selectedLandmark.archaeologicalNote[lang]}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : (
              <p className="text-sm text-[#445968] dark:text-[#A4B9C9]">{copy.selectPrompt}</p>
            )}

            {/* Quick Landmark Selector List */}
            <div className="mt-6 pt-5 border-t border-[#C6DAE6] dark:border-[#1E3240]">
              <div className="flex flex-wrap gap-1.5">
                {visibleLandmarks.map((lm) => {
                  const active = selectedLandmark?.id === lm.id;
                  return (
                    <button
                      key={lm.id}
                      type="button"
                      onClick={() => setSelectedId(lm.id)}
                      className={`px-2.5 py-1 text-xs rounded-sm transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#B33224] dark:bg-[#E8B857] text-white dark:text-[#10161B] font-medium'
                          : 'bg-[#D8E7F0] dark:bg-[#172836] text-[#2F4759] dark:text-[#A4B9C9] hover:text-[#13222E] dark:hover:text-[#EEF4F8]'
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

        {/* Illustrated Landform Atlas (Các dạng địa hình minh họa) */}
        <div
          id="landform-atlas"
          className="mt-14 pt-10 border-t border-[#C6DAE6] dark:border-[#1E3240]"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div className="max-w-3xl">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B87D1E] dark:text-[#E8B857]">
                {terrainUi.atlasKicker}
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-semibold text-[#13222E] dark:text-[#EEF4F8] tracking-tight">
                {terrainUi.atlasTitle}
              </h3>
              <p className="mt-2 text-sm text-[#445968] dark:text-[#A4B9C9] leading-relaxed">
                {terrainUi.atlasHint}
              </p>
            </div>
            {activeTerrainId && (
              <button
                type="button"
                onClick={() => setActiveTerrainId(null)}
                className="px-3.5 py-1.5 text-xs font-medium rounded-md border border-[#BBD3E2] dark:border-[#284254] text-[#355166] dark:text-[#A6BFCF] hover:border-[#B33224] dark:hover:border-[#E8B857] hover:text-[#B33224] dark:hover:text-[#E8B857] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {terrainUi.clearHighlightLabel}
              </button>
            )}
          </div>

          {/* 6 Illustrated Geological & Landform Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {TERRAIN_TYPES.map((terrain) => {
              const isSelected = activeTerrainId === terrain.id;
              return (
                <button
                  key={terrain.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectTerrain(terrain.id)}
                  className={`text-left rounded-sm border overflow-hidden transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C4E78] ${
                    isSelected
                      ? 'border-[#B33224] dark:border-[#E8B857] bg-[#FFFDF8] dark:bg-[#152431] shadow-sm'
                      : 'border-[#C2D7E5] dark:border-[#203647] bg-[#F7FBFD] dark:bg-[#111E29] hover:border-[#1C4E78] dark:hover:border-[#63AFE6]'
                  }`}
                >
                  {/* Illustrated Terrain Cross-Section Plate */}
                  <div className="w-full aspect-[16/9] border-b border-[#D2E2EC] dark:border-[#203647] bg-[#F2EDE0] dark:bg-[#0F1B24] overflow-hidden">
                    <TerrainIllustration terrainId={terrain.id} className="w-full h-full block" />
                  </div>

                  {/* Clean Editorial Metadata & Landform Description */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono tabular-nums text-[#52697A] dark:text-[#8CA4B5]">
                        <span
                          className={
                            isSelected
                              ? 'font-semibold text-[#B33224] dark:text-[#E8B857]'
                              : 'font-semibold text-[#1C4E78] dark:text-[#63AFE6]'
                          }
                        >
                          {terrain.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{terrain.elevationRange}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {terrain.mapMode === 'regional'
                            ? terrainUi.modeTagRegional
                            : terrainUi.modeTagCitadel}
                        </span>
                      </div>

                      <h4 className="mt-2 text-lg font-semibold font-serif text-[#13222E] dark:text-[#EEF4F8] leading-snug">
                        {terrain.name[lang]}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm text-[#445968] dark:text-[#A4B9C9] leading-relaxed">
                        {terrain.shortTrait[lang]}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-[#DCE8F0] dark:border-[#1C3040] flex items-center justify-between text-xs">
                      <span className="text-[#52697A] dark:text-[#8CA4B5] truncate pr-2">
                        {terrain.geomorphology[lang]}
                      </span>
                      <span
                        className={`font-medium whitespace-nowrap shrink-0 ${
                          isSelected
                            ? 'text-[#B33224] dark:text-[#E8B857]'
                            : 'text-[#1C4E78] dark:text-[#63AFE6]'
                        }`}
                      >
                        {isSelected ? terrainUi.highlightActiveLabel : terrainUi.viewOnMapLabel}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Focused Landform Geological & Historical Analysis Strip */}
          {activeTerrain && (
            <div className="mt-6 p-5 sm:p-6 rounded-sm border border-[#BBD3E2] dark:border-[#243B4D] bg-[#FBF9F2] dark:bg-[#12202B] grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4">
                <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-[#B87D1E] dark:text-[#E8B857]">
                  <span>{activeTerrain.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTerrain.elevationRange}</span>
                </div>
                <h4 className="mt-1.5 text-xl font-semibold font-serif text-[#13222E] dark:text-[#EEF4F8]">
                  {activeTerrain.name[lang]}
                </h4>
                <p className="mt-1 text-xs font-serif italic text-[#4E6475] dark:text-[#96AEC0]">
                  {activeTerrain.geomorphology[lang]}
                </p>
              </div>
              <div className="lg:col-span-4 lg:border-l lg:border-[#D2E2EC] dark:lg:border-[#203647] lg:pl-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#146356] dark:text-[#44C0A8]">
                  {terrainUi.soilWaterLabel}
                </p>
                <p className="mt-1.5 text-sm text-[#2C3E4C] dark:text-[#CAD9E5] leading-relaxed">
                  {activeTerrain.soilAndWater[lang]}
                </p>
              </div>
              <div className="lg:col-span-4 lg:border-l lg:border-[#D2E2EC] dark:lg:border-[#203647] lg:pl-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#B33224] dark:text-[#EE6E5E]">
                  {terrainUi.auLacUseLabel}
                </p>
                <p className="mt-1.5 text-sm text-[#2C3E4C] dark:text-[#CAD9E5] leading-relaxed">
                  {activeTerrain.auLacUse[lang]}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Four Pillars of Natural Conditions — 4-Color Typographic Grid */}
        <div className="mt-14 pt-10 border-t border-[#C6DAE6] dark:border-[#1E3240]">
          <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#1C4E78] dark:text-[#63AFE6] mb-6 font-sans">
            {copy.naturalFactorsHeading}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {NATURAL_FACTORS.map((factor, idx) => {
              const accent = factorAccents[idx % factorAccents.length];
              return (
                <article key={factor.id} className={`pt-4 ${accent.bar}`}>
                  <div className="flex items-baseline justify-between gap-2">
                    <span
                      className={`text-2xl font-semibold font-mono tabular-nums ${accent.metric}`}
                    >
                      {factor.metric}
                    </span>
                    <span className="text-[11px] text-[#52697A] dark:text-[#8CA4B5] text-right">
                      {factor.unit[lang]}
                    </span>
                  </div>
                  <h4 className="mt-3 text-lg font-semibold text-[#13222E] dark:text-[#EEF4F8] font-serif">
                    {factor.title[lang]}
                  </h4>
                  <p className="mt-2 text-sm text-[#445968] dark:text-[#A4B9C9] leading-relaxed">
                    {factor.description[lang]}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
