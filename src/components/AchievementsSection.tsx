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

const CATEGORY_STYLES: Record<
  AchievementCategory,
  { activeTab: string; accentText: string; hoverTitle: string }
> = {
  all: {
    activeTab: 'bg-[#133245] dark:bg-[#5BA4DF] text-white dark:text-[#0C151D]',
    accentText: 'text-[#133245] dark:text-[#63AFE6]',
    hoverTitle: 'group-hover:text-[#1C4E78] dark:group-hover:text-[#63AFE6]',
  },
  military: {
    activeTab: 'bg-[#B33224] dark:bg-[#D84C3F] text-white',
    accentText: 'text-[#B33224] dark:text-[#EE6E5E]',
    hoverTitle: 'group-hover:text-[#B33224] dark:group-hover:text-[#EE6E5E]',
  },
  metallurgy: {
    activeTab: 'bg-[#B87D1E] dark:bg-[#E5B454] text-white dark:text-[#12161B]',
    accentText: 'text-[#B87D1E] dark:text-[#E8B857]',
    hoverTitle: 'group-hover:text-[#B87D1E] dark:group-hover:text-[#E8B857]',
  },
  agriculture: {
    activeTab: 'bg-[#146356] dark:bg-[#38A892] text-white dark:text-[#081A17]',
    accentText: 'text-[#146356] dark:text-[#44C0A8]',
    hoverTitle: 'group-hover:text-[#146356] dark:group-hover:text-[#44C0A8]',
  },
  culture: {
    activeTab: 'bg-[#1C4E78] dark:bg-[#5BA4DF] text-white dark:text-[#0C151D]',
    accentText: 'text-[#1C4E78] dark:text-[#63AFE6]',
    hoverTitle: 'group-hover:text-[#1C4E78] dark:group-hover:text-[#63AFE6]',
  },
};

function ArtifactIllustration({ id }: { id: AchievementItem['illustrationId'] }) {
  const plateBg: Record<AchievementItem['illustrationId'], string> = {
    coloa: 'fill-[#E6F1F5] dark:fill-[#112029]',
    crossbow: 'fill-[#F6EAE5] dark:fill-[#221617]',
    drum: 'fill-[#F6EEDB] dark:fill-[#211C13]',
    plow: 'fill-[#E5F2EC] dark:fill-[#11211C]',
    boat: 'fill-[#E4EFF7] dark:fill-[#101E2B]',
    ceramic: 'fill-[#F5ECE7] dark:fill-[#201818]',
  };

  return (
    <svg
      viewBox="0 0 320 180"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <rect width="320" height="180" className={plateBg[id]} />
      {id === 'coloa' && (
        <g fill="none" strokeLinecap="round">
          <ellipse cx="160" cy="92" rx="114" ry="62" className="stroke-[#2477A6]/65 dark:stroke-[#4DA8DB]/60" strokeWidth="10" />
          <ellipse cx="160" cy="92" rx="103" ry="54" className="stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="3.8" />
          <ellipse cx="160" cy="92" rx="71" ry="38" className="stroke-[#2477A6]/60 dark:stroke-[#4DA8DB]/55" strokeWidth="6.5" />
          <ellipse cx="160" cy="92" rx="64" ry="33" className="stroke-[#146356] dark:stroke-[#44C0A8]" strokeWidth="3" />
          <rect x="130" y="74" width="60" height="36" rx="2" className="stroke-[#B33224] dark:stroke-[#EE6E5E] fill-[#B33224]/18 dark:fill-[#EE6E5E]/20" strokeWidth="3" />
          <path d="M 35 154 C 110 144, 210 148, 285 138" className="stroke-[#1C4E78] dark:stroke-[#63AFE6]" strokeWidth="5.5" />
        </g>
      )}
      {id === 'crossbow' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Curved composite prod */}
          <path d="M 55 122 Q 160 32 265 122" className="stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="7.5" />
          {/* Bowstring */}
          <path d="M 55 122 L 160 136 L 265 122" className="stroke-[#1C4E78] dark:stroke-[#63AFE6]" strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Lacquered rosewood stock */}
          <path d="M 148 158 L 152 62 L 168 62 L 172 158 Z" className="fill-[#6E251B] dark:fill-[#8A3226] stroke-[#3B1510]" strokeWidth="1.6" />
          <rect x="151" y="102" width="18" height="14" rx="1.5" className="fill-[#D9A238] stroke-[#7A510F]" strokeWidth="1.2" />
          {/* 5 fanned polychrome bronze bolts */}
          {[-16, -8, 0, 8, 16].map((dx, i) => (
            <g key={dx}>
              <line
                x1={160 + dx * 0.45}
                y1="128"
                x2={160 + dx * 1.4}
                y2="34"
                className={i % 2 === 0 ? 'stroke-[#B33224] dark:stroke-[#EE6E5E]' : 'stroke-[#146356] dark:stroke-[#44C0A8]'}
                strokeWidth="2"
              />
              <polygon
                points={`${160 + dx * 1.4},22 ${155.5 + dx * 1.4},36 ${164.5 + dx * 1.4},36`}
                className="fill-[#C98D22] dark:fill-[#F0C46B]"
              />
            </g>
          ))}
        </g>
      )}
      {id === 'drum' && (
        <g fill="none">
          <circle cx="160" cy="90" r="68" className="fill-[#146356]/14 dark:fill-[#44C0A8]/15 stroke-[#146356] dark:stroke-[#44C0A8]" strokeWidth="2.8" />
          <circle cx="160" cy="90" r="56" className="stroke-[#B87D1E]/85 dark:stroke-[#E8B857]/85" strokeWidth="1.6" strokeDasharray="4 3" />
          <circle cx="160" cy="90" r="40" className="fill-[#B87D1E]/14 dark:fill-[#E8B857]/16 stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="2" />
          <circle cx="160" cy="90" r="14" className="fill-[#B33224]/25 dark:fill-[#EE6E5E]/28 stroke-[#B33224] dark:stroke-[#EE6E5E]" strokeWidth="2" />
          {/* 14-ray Dong Son star */}
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i * Math.PI * 2) / 14;
            const x1 = 160 + Math.cos(a) * 14;
            const y1 = 90 + Math.sin(a) * 14;
            const x2 = 160 + Math.cos(a) * 37;
            const y2 = 90 + Math.sin(a) * 37;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                className="stroke-[#B87D1E] dark:stroke-[#F0C46B]"
                strokeWidth="1.8"
              />
            );
          })}
        </g>
      )}
      {id === 'plow' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Terraced rice field contours behind bronze ploughshare */}
          <path d="M 30 132 Q 160 118 290 132" className="stroke-[#146356]/45 dark:stroke-[#44C0A8]/45" strokeWidth="2.5" />
          <path d="M 45 148 Q 160 136 275 148" className="stroke-[#146356]/65 dark:stroke-[#44C0A8]/65" strokeWidth="2.5" />
          {/* Heart-shaped bronze ploughshare */}
          <path
            d="M 160 28 C 188 42, 214 74, 216 108 C 194 124, 174 138, 160 150 C 146 138, 126 124, 104 108 C 106 74, 132 42, 160 28 Z"
            className="fill-[#B87D1E]/24 dark:fill-[#E8B857]/24 stroke-[#B87D1E] dark:stroke-[#E8B857]"
            strokeWidth="3.2"
          />
          <path d="M 160 30 L 160 144" className="stroke-[#146356] dark:stroke-[#44C0A8]" strokeWidth="2.6" />
          <path d="M 140 52 L 160 72 L 180 52" className="stroke-[#B33224] dark:stroke-[#EE6E5E]" strokeWidth="2" />
        </g>
      )}
      {id === 'boat' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Dong Son curved war canoe */}
          <path
            d="M 48 92 C 88 128, 232 128, 272 86 C 242 106, 78 108, 48 92 Z"
            className="fill-[#B33224]/22 dark:fill-[#EE6E5E]/22 stroke-[#B33224] dark:stroke-[#EE6E5E]"
            strokeWidth="3"
          />
          {/* Prow bird head & stern plume */}
          <path d="M 48 92 C 38 78, 44 64, 58 66" className="stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="2.8" />
          <path d="M 272 86 C 282 72, 276 58, 264 60" className="stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="2.8" />
          {/* Oars & turquoise river waves */}
          {[95, 125, 155, 185, 215].map((x) => (
            <line key={x} x1={x} y1="104" x2={x - 10} y2="134" className="stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="2" />
          ))}
          <path d="M 32 142 Q 95 132 160 142 T 288 142" className="stroke-[#1C4E78] dark:stroke-[#63AFE6]" strokeWidth="2.6" />
          <path d="M 52 154 Q 108 146 164 154 T 270 154" className="stroke-[#146356]/75 dark:stroke-[#44C0A8]/75" strokeWidth="2" />
        </g>
      )}
      {id === 'ceramic' && (
        <g fill="none" strokeLinecap="round">
          {/* Terracotta tubular roof tile & jade-gold lotus medallion */}
          <path
            d="M 86 68 L 212 52 C 232 52, 242 74, 242 94 C 242 114, 232 132, 212 132 L 86 120"
            className="fill-[#B33224]/20 dark:fill-[#EE6E5E]/20 stroke-[#B33224] dark:stroke-[#EE6E5E]"
            strokeWidth="2.8"
          />
          <ellipse cx="96" cy="94" rx="28" ry="30" className="fill-[#FAF2E3] dark:fill-[#1A2024] stroke-[#B87D1E] dark:stroke-[#E8B857]" strokeWidth="3" />
          <circle cx="96" cy="94" r="15" className="stroke-[#146356] dark:stroke-[#44C0A8]" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="96" cy="94" r="5" className="fill-[#B33224] dark:fill-[#EE6E5E]" />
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
      className="py-16 lg:py-24 border-t border-[#E3D4B7] dark:border-[#24303A] bg-[#FAF5E8] dark:bg-[#13171B]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#B87D1E] dark:text-[#E8B857] mb-2.5">
            {copy.kicker}
          </p>
          <h2 className="text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#181614] dark:text-[#F2EFE9] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-3.5 text-base text-[#524A3E] dark:text-[#ABB4BE] leading-relaxed">
            {copy.lead}
          </p>
        </div>

        {/* Color-Coded Category Filter Tabs + Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-10 pb-5 border-b border-[#E3D4B7] dark:border-[#24303A]">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              const style = CATEGORY_STYLES[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? style.activeTab
                      : 'bg-[#EDE3CE] dark:bg-[#1B232B] text-[#4E4539] dark:text-[#ABB4BE] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                  }`}
                >
                  {copy.categories[cat]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-[#857255] dark:text-[#8E9BA8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.searchPlaceholder}
              aria-label={copy.searchPlaceholder}
              className="w-full pl-9 pr-3 py-2 text-sm rounded-sm border border-[#DCCBA9] dark:border-[#293642] bg-[#FFFDF8] dark:bg-[#172028] text-[#181614] dark:text-[#F2EFE9] placeholder:text-[#8A7D6A] focus:outline-none focus:border-[#B87D1E] dark:focus:border-[#E8B857]"
            />
          </div>
        </div>

        {/* Curated Polychrome Archival Catalog Plates */}
        {filtered.length === 0 ? (
          <div className="rounded-sm border border-[#DCCBA9] dark:border-[#293642] bg-[#FFFDF8] dark:bg-[#172028] p-10 text-center">
            <p className="text-sm text-[#575044] dark:text-[#ABB4BE]">{copy.emptyState}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {filtered.map((item) => {
              const catStyle = CATEGORY_STYLES[item.category];
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between border-b border-[#E3D4B7] dark:border-[#24303A] pb-6 group"
                >
                  <div>
                    <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#DCCBA9] dark:border-[#293642]">
                      <ArtifactIllustration id={item.illustrationId} />
                    </div>
                    <div className="pt-4">
                      {/* Zero-pill unboxed accession metadata with category pigment */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6354] dark:text-[#8E9BA8]">
                        <span className={`font-mono tabular-nums font-semibold ${catStyle.accentText}`}>
                          {item.accessionNo}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium">{copy.categories[item.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{item.period}</span>
                      </div>

                      <h3
                        className={`mt-2 text-xl font-semibold text-[#181614] dark:text-[#F2EFE9] leading-snug transition-colors ${catStyle.hoverTitle}`}
                      >
                        {item.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm text-[#524A3E] dark:text-[#ABB4BE] leading-relaxed">
                        {item.summary[lang]}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#E6DAC0] dark:border-[#1E2933] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveItem(item)}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium hover:underline cursor-pointer ${catStyle.accentText}`}
                    >
                      <span>{copy.inspectButton}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onListenArtifact(item)}
                      aria-label={`${copy.listenItem}: ${item.title[lang]}`}
                      title={copy.listenItem}
                      className="p-2 rounded-sm text-[#146356] dark:text-[#44C0A8] hover:bg-[#E4F2EC] dark:hover:bg-[#142724] transition-colors cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Artifact Accession Detail Dialog */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artifact-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B141C]/70"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-sm border border-[#DCCBA9] dark:border-[#2B3B47] bg-[#FAF6EC] dark:bg-[#131C24] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#E3D4B7] dark:border-[#24323E]">
              <span
                className={`font-mono text-xs tabular-nums font-semibold ${CATEGORY_STYLES[activeItem.category].accentText}`}
              >
                {copy.accessionLabel}: {activeItem.accessionNo} · {activeItem.period}
              </span>
              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label={copy.closeModal}
                className="p-1.5 rounded-md text-[#575044] dark:text-[#ABB4BE] hover:bg-[#EDE3CE] dark:hover:bg-[#1E2B36] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[16/8] border-b border-[#E3D4B7] dark:border-[#24323E]">
              <ArtifactIllustration id={activeItem.illustrationId} />
            </div>

            <div className="p-6 sm:p-8">
              <h3
                id="artifact-dialog-title"
                className="text-2xl sm:text-3xl font-semibold text-[#181614] dark:text-[#F2EFE9]"
              >
                {activeItem.title[lang]}
              </h3>
              <p className="mt-3 text-base text-[#3D372E] dark:text-[#CFD7DF] leading-relaxed">
                {activeItem.summary[lang]}
              </p>

              <dl className="mt-6 pt-5 border-t border-[#E3D4B7] dark:border-[#24323E] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#B87D1E] dark:text-[#E8B857]">
                    {copy.materialLabel}
                  </dt>
                  <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.material[lang]}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-[#1C4E78] dark:text-[#63AFE6]">
                    {copy.dimensionsLabel}
                  </dt>
                  <dd className="mt-1 font-mono tabular-nums text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.dimensions}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-[#146356] dark:text-[#44C0A8]">
                    {copy.locationLabel}
                  </dt>
                  <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                    {activeItem.location[lang]}
                  </dd>
                </div>
                <div className="sm:col-span-2 pt-3 border-t border-[#EAE0CA] dark:border-[#24323E]">
                  <dt className="text-xs uppercase tracking-wider text-[#B33224] dark:text-[#EE6E5E]">
                    {copy.significanceLabel}
                  </dt>
                  <dd className="mt-1.5 text-[#3D372E] dark:text-[#CFD7DF] leading-relaxed">
                    {activeItem.significance[lang]}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-[#1C4E78] dark:text-[#63AFE6]">
                    {copy.archaeologyLabel}
                  </dt>
                  <dd className="mt-1.5 text-[#524A3E] dark:text-[#ABB4BE] leading-relaxed">
                    {activeItem.archaeologicalDetail[lang]}
                  </dd>
                </div>
              </dl>

              <div className="mt-7 pt-5 border-t border-[#E3D4B7] dark:border-[#24323E] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onListenArtifact(activeItem);
                    setActiveItem(null);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-[#146356] dark:bg-[#38A892] text-white dark:text-[#081A17] hover:bg-[#0F4D42] transition-colors cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>{copy.listenItem}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-[#DCCBA9] dark:border-[#2B3B47] text-[#181614] dark:text-[#F2EFE9] hover:bg-[#EDE3CE] dark:hover:bg-[#1E2B36] transition-colors cursor-pointer"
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
