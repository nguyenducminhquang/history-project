import { PRESERVATION_PHOTOS, STORY_UI_COPY } from '../data/citadelContent';
import type { Language } from '../types/exhibition';

interface PreservationSectionProps {
  lang: Language;
}

export function PreservationSection({ lang }: PreservationSectionProps) {
  const copy = STORY_UI_COPY[lang].preservation;
  const [aerialWell, tamQuan, ceremonialAxis, panorama] = PRESERVATION_PHOTOS;

  return (
    <section
      id="preservation"
      className="scroll-mt-16 py-16 lg:py-24 border-t border-[#C4DDD2] dark:border-[#1C322E] bg-[#EBF4F0] dark:bg-[#0D1817]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-widest uppercase text-[#146356] dark:text-[#44C0A8]">
              {copy.kicker}
            </p>
            <h2 className="mt-2 text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#132220] dark:text-[#EFF5F3] tracking-tight">
              {copy.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#445955] dark:text-[#A2BAB5] leading-relaxed">
              {copy.lead}
            </p>
          </div>
        </div>

        {/* Asymmetric Museum Photography Essay (All 4 Authentic Cổ Loa Site Photographs) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Dominant Lead Plate (7 cols) */}
          <figure className="lg:col-span-7">
            <div className="rounded-sm overflow-hidden border border-[#B8D4C8] dark:border-[#243E39] bg-[#DCECE5] dark:bg-[#132421] shadow-xs">
              <img
                src={panorama.src}
                alt={panorama.caption[lang]}
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
            <figcaption className="mt-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6 text-xs">
              <span className="font-serif italic text-[#3F5550] dark:text-[#AEC4BF] leading-relaxed">
                {panorama.caption[lang]}
              </span>
              <span className="font-mono text-[11px] text-[#146356] dark:text-[#44C0A8] shrink-0">
                {panorama.credit[lang]}
              </span>
            </figcaption>
          </figure>

          {/* Secondary Stacked Architectural Plates (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <figure>
              <div className="rounded-sm overflow-hidden border border-[#D8C5B8] dark:border-[#3B2A26] bg-[#EFE5DC] dark:bg-[#1F1716] shadow-xs">
                <img
                  src={tamQuan.src}
                  alt={tamQuan.caption[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#445955] dark:text-[#A2BAB5]">
                {tamQuan.caption[lang]}
              </figcaption>
            </figure>

            <figure>
              <div className="rounded-sm overflow-hidden border border-[#C1D5E2] dark:border-[#233947] bg-[#E2EDF4] dark:bg-[#13212B] shadow-xs">
                <img
                  src={ceremonialAxis.src}
                  alt={ceremonialAxis.caption[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs font-serif italic text-[#445955] dark:text-[#A2BAB5]">
                {ceremonialAxis.caption[lang]}
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Lower Editorial Feature: Aerial Giếng Ngọc + Three Color-Coded Preservation Pillars */}
        <div className="mt-12 pt-10 border-t border-[#C4DDD2] dark:border-[#1C322E] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <figure className="lg:col-span-5">
            <div className="rounded-sm overflow-hidden border border-[#B8D4C8] dark:border-[#243E39] bg-[#DCECE5] dark:bg-[#132421] shadow-xs">
              <img
                src={aerialWell.src}
                alt={aerialWell.caption[lang]}
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-xs font-serif italic text-[#445955] dark:text-[#A2BAB5]">
              {aerialWell.caption[lang]}
            </figcaption>
          </figure>

          <div className="lg:col-span-7 divide-y divide-[#C4DDD2] dark:divide-[#1C322E]">
            <article className="pb-6">
              <p className="font-mono text-xs font-semibold text-[#B33224] dark:text-[#EE6E5E]">
                01
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[#132220] dark:text-[#EFF5F3]">
                {copy.statusTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#3F5550] dark:text-[#B5CBC6] leading-relaxed">
                {copy.statusText}
              </p>
            </article>

            <article className="py-6">
              <p className="font-mono text-xs font-semibold text-[#B87D1E] dark:text-[#E8B857]">
                02
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[#132220] dark:text-[#EFF5F3]">
                {copy.festivalTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#3F5550] dark:text-[#B5CBC6] leading-relaxed">
                {copy.festivalText}
              </p>
            </article>

            <article className="pt-6">
              <p className="font-mono text-xs font-semibold text-[#146356] dark:text-[#44C0A8]">
                03
              </p>
              <h3 className="mt-1 text-xl font-semibold text-[#132220] dark:text-[#EFF5F3]">
                {copy.archaeologyTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#3F5550] dark:text-[#B5CBC6] leading-relaxed">
                {copy.archaeologyText}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
