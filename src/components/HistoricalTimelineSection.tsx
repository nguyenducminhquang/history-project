import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { STORY_UI_COPY, TIMELINE_ERAS } from '../data/citadelContent';
import type { Language } from '../types/exhibition';

interface HistoricalTimelineSectionProps {
  lang: Language;
}

const ERA_PALETTES = [
  {
    activeTab: 'bg-[#B33224] dark:bg-[#C94A3D] text-white border-[#B33224] dark:border-[#E06A5E]',
    activeYear: 'text-[#FDE3B8]',
    inactiveBar: 'bg-[#B33224] dark:bg-[#EE6E5E]',
    yearText: 'text-[#B33224] dark:text-[#EE6E5E]',
  },
  {
    activeTab: 'bg-[#B87D1E] dark:bg-[#D69E3B] text-white dark:text-[#12161B] border-[#B87D1E] dark:border-[#E8B857]',
    activeYear: 'text-[#FFF4DC] dark:text-[#2B1C06]',
    inactiveBar: 'bg-[#B87D1E] dark:bg-[#E8B857]',
    yearText: 'text-[#B87D1E] dark:text-[#E8B857]',
  },
  {
    activeTab: 'bg-[#1C4E78] dark:bg-[#3A7BB0] text-white border-[#1C4E78] dark:border-[#63AFE6]',
    activeYear: 'text-[#D6ECFF]',
    inactiveBar: 'bg-[#1C4E78] dark:bg-[#63AFE6]',
    yearText: 'text-[#1C4E78] dark:text-[#63AFE6]',
  },
  {
    activeTab: 'bg-[#146356] dark:bg-[#2A8A79] text-white border-[#146356] dark:border-[#44C0A8]',
    activeYear: 'text-[#D5F7EE]',
    inactiveBar: 'bg-[#146356] dark:bg-[#44C0A8]',
    yearText: 'text-[#146356] dark:text-[#44C0A8]',
  },
  {
    activeTab: 'bg-[#8A2E4B] dark:bg-[#B04B6B] text-white border-[#8A2E4B] dark:border-[#E07898]',
    activeYear: 'text-[#FADAE4]',
    inactiveBar: 'bg-[#8A2E4B] dark:bg-[#E07898]',
    yearText: 'text-[#8A2E4B] dark:text-[#E07898]',
  },
];

export function HistoricalTimelineSection({ lang }: HistoricalTimelineSectionProps) {
  const copy = STORY_UI_COPY[lang].timeline;
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  const activeEra = TIMELINE_ERAS[activeIndex] ?? TIMELINE_ERAS[0];
  const activePalette = ERA_PALETTES[activeIndex % ERA_PALETTES.length];

  return (
    <section
      id="timeline"
      className="py-16 lg:py-24 border-t border-[#E3D9C6] dark:border-[#1E2A34] bg-[#FAF7F0] dark:bg-[#10161C]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-widest uppercase text-[#B33224] dark:text-[#EE6E5E]">
              {copy.kicker}
            </p>
            <h2 className="mt-2 text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#181A1C] dark:text-[#F1F0EC] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-4 text-base text-[#494640] dark:text-[#B5BEC6] leading-relaxed max-w-2xl first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:text-[#B33224] dark:first-letter:text-[#E8B857]">
              {copy.lead}
            </p>
          </div>

          <aside className="lg:col-span-5 p-6 rounded-sm bg-[#F4ECDC] dark:bg-[#162028] border border-[#E2D3B7] dark:border-[#243440]">
            <h3 className="text-xs font-mono uppercase tracking-widest text-[#B87D1E] dark:text-[#E8B857]">
              {copy.significanceHeading}
            </h3>
            <p className="mt-3 text-sm text-[#433E36] dark:text-[#C4CDD5] leading-relaxed">
              {copy.significanceLead}
            </p>
          </aside>
        </div>

        {/* Interactive Polychrome Chronological Rail */}
        <div className="mt-12">
          <div
            role="tablist"
            aria-label={copy.title}
            className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 border-b border-[#E3D9C6] dark:border-[#1E2A34] pb-5"
          >
            {TIMELINE_ERAS.map((era, idx) => {
              const isSelected = idx === activeIndex;
              const pal = ERA_PALETTES[idx % ERA_PALETTES.length];
              return (
                <button
                  key={era.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative overflow-hidden text-left px-3.5 py-3 rounded-sm border transition-all cursor-pointer ${
                    isSelected
                      ? pal.activeTab
                      : 'bg-[#FFFFFF]/75 dark:bg-[#151E26] border-[#DFD5C3] dark:border-[#243340] text-[#494640] dark:text-[#B5BEC6] hover:border-[#B87D1E] dark:hover:border-[#E8B857]'
                  }`}
                >
                  {!isSelected && (
                    <span
                      className={`absolute inset-x-0 top-0 h-[3px] ${pal.inactiveBar}`}
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`block font-mono text-xs tabular-nums font-semibold ${
                      isSelected ? pal.activeYear : pal.yearText
                    }`}
                  >
                    {era.year}
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm font-medium truncate">
                    {era.eraLabel[lang]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Animated Era Stage */}
          <motion.div
            key={activeEra.id + lang}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline"
          >
            <div className="lg:col-span-4">
              <p
                className={`font-serif text-4xl sm:text-5xl font-semibold tabular-nums ${activePalette.yearText}`}
              >
                {activeEra.year}
              </p>
              <p className="mt-2 text-xs font-mono uppercase tracking-widest text-[#5E656B] dark:text-[#8E9CA8]">
                0{activeIndex + 1} / 0{TIMELINE_ERAS.length} · {activeEra.eraLabel[lang]}
              </p>
            </div>

            <div className="lg:col-span-8">
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#181A1C] dark:text-[#F1F0EC]">
                {activeEra.title[lang]}
              </h3>
              <p className="mt-4 text-base text-[#363638] dark:text-[#CBD3DA] leading-relaxed max-w-2xl">
                {activeEra.summary[lang]}
              </p>
              <div className="mt-6 pt-4 border-t border-[#E3D9C6] dark:border-[#1E2A34] flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
                <span
                  className={`font-mono text-xs uppercase tracking-wider font-semibold ${activePalette.yearText}`}
                >
                  {copy.keyFactLabel}:
                </span>
                <span className="font-serif italic text-[#181A1C] dark:text-[#F1F0EC]">
                  {activeEra.keyFact[lang]}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
