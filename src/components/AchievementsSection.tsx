import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Volume2, X } from 'lucide-react';
import { ACHIEVEMENTS, UI_COPY } from '../data/content';
import type {
  AchievementCategory,
  AchievementItem,
  Language,
} from '../types/exhibition';
import { filterAchievements } from '../utils/exhibitionLogic';

interface AchievementsSectionProps {
  lang: Language;
  onListenArtifact: (item: AchievementItem) => void;
}

const CATEGORIES: AchievementCategory[] = [
  'all',
  'military',
  'metallurgy',
  'agriculture',
  'culture',
];

function ArtifactIllustration({ id }: { id: AchievementItem['illustrationId'] }) {
  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <rect
        width="320"
        height="180"
        className="fill-[#EFECE4] dark:fill-[#1F1C18]"
      />
      {id === 'coloa' && (
        <g fill="none" strokeLinecap="round">
          <ellipse cx="160" cy="92" rx="112" ry="62" className="stroke-[#4C7E96]/55 dark:stroke-[#5C9BB8]/55" strokeWidth="9" />
          <ellipse cx="160" cy="92" rx="103" ry="54" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="3.5" />
          <ellipse cx="160" cy="92" rx="70" ry="38" className="stroke-[#4C7E96]/50 dark:stroke-[#5C9BB8]/50" strokeWidth="6" />
          <ellipse cx="160" cy="92" rx="64" ry="33" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="3" />
          <rect x="130" y="74" width="60" height="36" rx="2" className="stroke-[#9E2A2B] dark:stroke-[#DF6C62] fill-[#9E2A2B]/12" strokeWidth="2.8" />
          <path d="M 35 154 C 110 144, 210 148, 285 138" className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]" strokeWidth="5" />
        </g>
      )}
      {id === 'crossbow' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Curved composite prod */}
          <path d="M 55 122 Q 160 32 265 122" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="7" />
          {/* Bowstring */}
          <path d="M 55 122 L 160 135 L 265 122" className="stroke-[#7A736A] dark:stroke-[#A8A095]" strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Stock */}
          <path d="M 148 156 L 152 62 L 168 62 L 172 156 Z" className="fill-[#5E2D1E] dark:fill-[#7A3F2B] stroke-[#3B1B12]" strokeWidth="1.5" />
          {/* 5 fanned bronze bolts */}
          {[-16, -8, 0, 8, 16].map((dx) => (
            <g key={dx}>
              <line x1={160 + dx * 0.45} y1="128" x2={160 + dx * 1.4} y2="34" className="stroke-[#9E2A2B] dark:stroke-[#D6685E]" strokeWidth="1.8" />
              <polygon
                points={`${160 + dx * 1.4},24 ${156 + dx * 1.4},36 ${164 + dx * 1.4},36`}
                className="fill-[#8C5A2B] dark:fill-[#D4A359]"
              />
            </g>
          ))}
        </g>
      )}
      {id === 'drum' && (
        <g fill="none">
          <circle cx="160" cy="90" r="66" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="2.5" />
          <circle cx="160" cy="90" r="54" className="stroke-[#8C5A2B]/65 dark:stroke-[#D4A359]/65" strokeWidth="1.2" strokeDasharray="4 3" />
          <circle cx="160" cy="90" r="38" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="1.6" />
          <circle cx="160" cy="90" r="14" className="fill-[#8C5A2B]/20 dark:fill-[#D4A359]/25 stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="1.8" />
          {/* 14-ray Dong Son star */}
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 14;
            const x1 = 160 + Math.cos(a) * 14;
            const y1 = 90 + Math.sin(a) * 14;
            const x2 = 160 + Math.cos(a) * 35;
            const y2 = 90 + Math.sin(a) * 35;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-[#8C5A2B] dark:stroke-[#D4A359]"
                strokeWidth="1.6"
              />
            );
          })}
        </g>
      )}
      {id === 'plow' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Heart-shaped bronze ploughshare */}
          <path
            d="M 160 32 C 188 46, 214 78, 216 112 C 194 128, 174 142, 160 154 C 146 142, 126 128, 104 112 C 106 78, 132 46, 160 32 Z"
            className="fill-[#8C5A2B]/20 dark:fill-[#D4A359]/20 stroke-[#8C5A2B] dark:stroke-[#D4A359]"
            strokeWidth="3"
          />
          <path d="M 160 34 L 160 148" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="2.4" />
          <path d="M 142 54 L 160 72 L 178 54" className="stroke-[#8C5A2B]/70 dark:stroke-[#D4A359]/70" strokeWidth="1.8" />
        </g>
      )}
      {id === 'boat' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Dong Son curved war canoe */}
          <path
            d="M 48 92 C 88 128, 232 128, 272 86 C 242 106, 78 108, 48 92 Z"
            className="fill-[#8C5A2B]/22 dark:fill-[#D4A359]/22 stroke-[#8C5A2B] dark:stroke-[#D4A359]"
            strokeWidth="2.8"
          />
          {/* Prow bird head & stern plume */}
          <path d="M 48 92 C 38 78, 44 64, 58 66" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="2.5" />
          <path d="M 272 86 C 282 72, 276 58, 264 60" className="stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="2.5" />
          {/* Oars & water ripples */}
          {[95, 125, 155, 185, 215].map((x) => (
            <line key={x} x1={x} y1="104" x2={x - 10} y2="134" className="stroke-[#57524B] dark:stroke-[#A8A095]" strokeWidth="1.8" />
          ))}
          <path d="M 38 144 Q 95 136 160 144 T 282 144" className="stroke-[#4C7E96] dark:stroke-[#5C9BB8]" strokeWidth="2" />
        </g>
      )}
      {id === 'ceramic' && (
        <g fill="none" strokeLinecap="round">
          {/* Tubular roof tile & lotus eaves medallion */}
          <path
            d="M 86 68 L 212 52 C 232 52, 242 74, 242 94 C 242 114, 232 132, 212 132 L 86 120"
            className="fill-[#9E2A2B]/15 dark:fill-[#D6685E]/15 stroke-[#8C5A2B] dark:stroke-[#D4A359]"
            strokeWidth="2.5"
          />
          <ellipse cx="96" cy="94" rx="28" ry="30" className="fill-[#EFECE4] dark:fill-[#1F1C18] stroke-[#8C5A2B] dark:stroke-[#D4A359]" strokeWidth="2.8" />
          <circle cx="96" cy="94" r="14" className="stroke-[#9E2A2B] dark:stroke-[#DF6C62]" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="96" cy="94" r="4" className="fill-[#8C5A2B] dark:fill-[#D4A359]" />
        </g>
      )}
    </svg>
  );
}

export function AchievementsSection({
  lang,
  onListenArtifact,
}: AchievementsSectionProps) {
  const copy = UI_COPY[lang].achievementsSection;
  const [category, setCategory] = useState<AchievementCategory>('all');
  const [query, setQuery] = useState<string>('');
  const [activeItem, setActiveItem] = useState<AchievementItem | null>(null);

  const filtered = useMemo(
    () => filterAchievements(ACHIEVEMENTS, category, query, lang),
    [category, query, lang],
  );

  return (
    <section
      id="achievements"
      className="py-16 lg:py-24 border-t border-[#DDD8CE] dark:border-[#2E2A24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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

        {/* Category Filter Tabs + Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-5 border-b border-[#DDD8CE] dark:border-[#2E2A24]">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#8C5A2B] dark:bg-[#D4A359] text-[#FFFFFF] dark:text-[#141210]'
                      : 'bg-[#EAE5DC] dark:bg-[#1E1B17] text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {copy.categories[cat]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#7A736A] dark:text-[#8E867B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] text-[#181614] dark:text-[#F2EFE9] placeholder:text-[#8A8277] focus:outline-none focus:border-[#8C5A2B] dark:focus:border-[#D4A359]"
            />
          </div>
        </div>

        {/* Curated Catalog Grid */}
        {filtered.length === 0 ? (
          <div className="rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-10 text-center">
            <p className="text-sm text-[#57524B] dark:text-[#A8A095]">{copy.emptyState}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#B89F80] dark:hover:border-[#5C4B36]"
              >
                <div>
                  <div className="aspect-[16/9] border-b border-[#EAE5DC] dark:border-[#2E2A24]">
                    <ArtifactIllustration id={item.illustrationId} />
                  </div>
                  <div className="p-6">
                    {/* Zero-pill unboxed accession metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A736A] dark:text-[#8E867B]">
                      <span className="font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                        {item.accessionNo}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{copy.categories[item.category]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{item.period}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-semibold text-[#181614] dark:text-[#F2EFE9] leading-snug">
                      {item.title[lang]}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#57524B] dark:text-[#A8A095] leading-relaxed">
                      {item.summary[lang]}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#EAE5DC] dark:border-[#2E2A24] flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveItem(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#8C5A2B] dark:text-[#D4A359] hover:underline cursor-pointer"
                  >
                    <span>{copy.inspectButton}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onListenArtifact(item)}
                    aria-label={`${copy.listenItem}: ${item.title[lang]}`}
                    title={copy.listenItem}
                    className="p-2 rounded-md text-[#57524B] dark:text-[#A8A095] hover:bg-[#F1EEE8] dark:hover:bg-[#26221D] hover:text-[#181614] dark:hover:text-[#F2EFE9] transition-colors cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Accessible Artifact Accession Detail Dialog */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artifact-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-xl border border-[#DDD8CE] dark:border-[#342F28] bg-[#F7F6F2] dark:bg-[#1A1815] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#DDD8CE] dark:border-[#2E2A24]">
              <span className="font-mono text-xs tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                {copy.accessionLabel}: {activeItem.accessionNo} · {activeItem.period}
              </span>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label={copy.closeModal}
                className="p-1.5 rounded-md text-[#57524B] dark:text-[#A8A095] hover:bg-[#EAE5DC] dark:hover:bg-[#2A2621] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/8] border-b border-[#DDD8CE] dark:border-[#2E2A24]">
              <ArtifactIllustration id={activeItem.illustrationId} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="artifact-dialog-title"
                className="text-2xl sm:text-3xl font-semibold text-[#181614] dark:text-[#F2EFE9]"
              >
                {activeItem.title[lang]}
              </h3>
              <p className="mt-3 text-base text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                {activeItem.summary[lang]}
              </p>

              <dl className="mt-6 pt-5 border-t border-[#DDD8CE] dark:border-[#2E2A24] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                    {copy.materialLabel}
                  </dt>
                  <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.material[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                    {copy.dimensionsLabel}
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.dimensions}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                    {copy.locationLabel}
                  </dt>
                  <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.location[lang]}
                  </dd>
                </div>
                <div className="sm:col-span-2 pt-3 border-t border-[#EAE5DC] dark:border-[#2E2A24]">
                  <dt className="text-xs uppercase tracking-wider text-[#8C5A2B] dark:text-[#D4A359]">
                    {copy.significanceLabel}
                  </dt>
                  <dd className="mt-1.5 text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                    {activeItem.significance[lang]}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-[#8C5A2B] dark:text-[#D4A359]">
                    {copy.archaeologyLabel}
                  </dt>
                  <dd className="mt-1.5 text-[#57524B] dark:text-[#A8A095] leading-relaxed">
                    {activeItem.archaeologicalDetail[lang]}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 pt-5 border-t border-[#DDD8CE] dark:border-[#2E2A24] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onListenArtifact(activeItem);
                    setActiveItem(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#8C5A2B] dark:bg-[#D4A359] text-white dark:text-[#141210] hover:bg-[#754920] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.listenItem}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#DDD8CE] dark:border-[#342F28] text-[#181614] dark:text-[#F2EFE9] hover:bg-[#EAE5DC] dark:hover:bg-[#26221D] transition-colors cursor-pointer"
                >
                  {copy.closeModal}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
