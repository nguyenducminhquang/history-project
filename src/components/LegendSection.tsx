import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { LEGEND_ACTS, STORY_UI_COPY } from '../data/citadelContent';
import type { Language } from '../types/exhibition';

interface LegendSectionProps {
  lang: Language;
}

export function LegendSection({ lang }: LegendSectionProps) {
  const copy = STORY_UI_COPY[lang].legend;
  const [actIndex, setActIndex] = useState<number>(0);
  const reducedMotion = useReducedMotion();

  const activeAct = LEGEND_ACTS[actIndex] ?? LEGEND_ACTS[0];

  const shortActLabels: Record<Language, [string, string, string]> = {
    vi: ['Thành Xoáy ốc', 'Nỏ Liên Châu', 'Giếng Ngọc'],
    en: ['Spiral Walls', 'Magic Crossbow', 'Pearl Well'],
    fr: ['Remparts', 'Arbalète', 'Puits de Perle'],
  };

  const actActiveStyles = [
    'bg-[#E8B857] text-[#1C1208] border-[#F0C875]',
    'bg-[#D95140] text-white border-[#F07565]',
    'bg-[#2FA88F] text-[#071F1A] border-[#52D1B7]',
  ];

  return (
    <section
      id="legend"
      className="scroll-mt-16 py-16 lg:py-24 bg-gradient-to-br from-[#2B1218] via-[#1C1420] to-[#101E2B] text-[#F4EFE7] border-t border-[#522930]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Spread Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#5B3B3A]/60">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-widest uppercase text-[#E8B857]">
              {copy.kicker}
            </p>
            <h2 className="mt-2.5 text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#FAF5EC] tracking-tight">
              {copy.title}
            </h2>
            <p className="mt-4 text-base text-[#C8BDC0] leading-relaxed max-w-2xl">
              {copy.lead}
            </p>
          </div>

          {/* 3-Act Story Navigation — Jewel-Toned Single-Row Strip */}
          <div className="lg:col-span-5 flex flex-wrap lg:flex-nowrap lg:justify-end gap-2">
            {LEGEND_ACTS.map((act, idx) => {
              const active = idx === actIndex;
              return (
                <button
                  key={act.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActIndex(idx)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? actActiveStyles[idx % actActiveStyles.length]
                      : 'border-[#543E44] bg-white/[0.04] text-[#DFD5D0] hover:border-[#E8B857] hover:text-white'
                  }`}
                >
                  <span className="font-serif italic mr-1.5">{act.actNumber}.</span>
                  <span>{shortActLabels[lang][idx]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Story & Real Site Photo Composition */}
        <motion.div
          key={activeAct.id + lang}
          initial={reducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
        >
          {/* Left 7 Columns: Pull Quote + Parallel Folk Legend vs Historical Core */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs tracking-widest uppercase text-[#F28270]">
              {activeAct.landmarkLink[lang]}
            </p>
            <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-[#FAF5EC]">
              {activeAct.actNumber}. {activeAct.title[lang]}
            </h3>

            {/* Editorial Pull Quote framed by gilded top & bottom hairlines */}
            <blockquote className="my-7 py-5 border-y border-[#8A6534]/65 font-serif italic text-xl sm:text-2xl text-[#F7E8CC] leading-snug">
              {activeAct.quote[lang]}
            </blockquote>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-4 rounded-sm bg-[#0E2624]/55 border border-[#2B6E60]/55">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#52D1B7] pb-2 border-b border-[#2B6E60]/50">
                  {copy.mythTab}
                </h4>
                <p className="mt-3 text-sm sm:text-[15px] text-[#D7E5E1] leading-relaxed">
                  {activeAct.mythNarrative[lang]}
                </p>
              </div>
              <div className="p-4 rounded-sm bg-[#102234]/60 border border-[#2C5A82]/55">
                <h4 className="text-xs font-mono uppercase tracking-widest text-[#6CB9EB] pb-2 border-b border-[#2C5A82]/50">
                  {copy.historyTab}
                </h4>
                <p className="mt-3 text-sm sm:text-[15px] text-[#D4E2EE] leading-relaxed">
                  {activeAct.historicalCore[lang]}
                </p>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Real Aerial Photograph of Giếng Ngọc & Đền Thượng */}
          <figure className="lg:col-span-5">
            <div className="rounded-sm overflow-hidden border border-[#8A6534]/70 bg-[#12161E] shadow-lg">
              <img
                src="/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu_24062634.webp"
                alt={copy.photoCaption}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs font-serif italic text-[#CBBBA8] leading-relaxed">
              {copy.photoCaption}
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
