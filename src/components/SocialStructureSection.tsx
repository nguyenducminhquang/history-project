import { useState } from 'react';
import { ETHNIC_GROUPS, SOCIAL_TIERS, UI_COPY } from '../data/content';
import type { Language } from '../types/exhibition';

interface SocialStructureSectionProps {
  lang: Language;
}

const TIER_PALETTES = [
  {
    selected:
      'bg-[#B33224] dark:bg-[#C94A3D] border-[#8D2318] dark:border-[#EE6E5E] text-white shadow-sm',
    unselected:
      'bg-[#FAF2F0] dark:bg-[#1E1415] border-[#E4C2BC] dark:border-[#422626] text-[#1A1D1E] dark:text-[#F1F2F0] hover:border-[#B33224] dark:hover:border-[#EE6E5E]',
    selectedMeta: 'text-[#FDE3B8]',
    unselectedMeta: 'text-[#B33224] dark:text-[#EE6E5E]',
    accentText: 'text-[#B33224] dark:text-[#EE6E5E]',
  },
  {
    selected:
      'bg-[#B87D1E] dark:bg-[#D69E3B] border-[#926112] dark:border-[#F0C46B] text-white dark:text-[#12161B] shadow-sm',
    unselected:
      'bg-[#FAF5EA] dark:bg-[#1E1B13] border-[#E4D1AE] dark:border-[#423822] text-[#1A1D1E] dark:text-[#F1F2F0] hover:border-[#B87D1E] dark:hover:border-[#E8B857]',
    selectedMeta: 'text-[#FFF4DC] dark:text-[#2B1C06]',
    unselectedMeta: 'text-[#B87D1E] dark:text-[#E8B857]',
    accentText: 'text-[#B87D1E] dark:text-[#E8B857]',
  },
  {
    selected:
      'bg-[#146356] dark:bg-[#2A8A79] border-[#0E4A40] dark:border-[#44C0A8] text-white shadow-sm',
    unselected:
      'bg-[#EFF7F4] dark:bg-[#11221F] border-[#BDDCD1] dark:border-[#21423B] text-[#1A1D1E] dark:text-[#F1F2F0] hover:border-[#146356] dark:hover:border-[#44C0A8]',
    selectedMeta: 'text-[#D4F6EC]',
    unselectedMeta: 'text-[#146356] dark:text-[#44C0A8]',
    accentText: 'text-[#146356] dark:text-[#44C0A8]',
  },
  {
    selected:
      'bg-[#1C4E78] dark:bg-[#3A7BB0] border-[#133859] dark:border-[#63AFE6] text-white shadow-sm',
    unselected:
      'bg-[#EFF5FA] dark:bg-[#111E29] border-[#BDD4E6] dark:border-[#223B4F] text-[#1A1D1E] dark:text-[#F1F2F0] hover:border-[#1C4E78] dark:hover:border-[#63AFE6]',
    selectedMeta: 'text-[#D6ECFF]',
    unselectedMeta: 'text-[#1C4E78] dark:text-[#63AFE6]',
    accentText: 'text-[#1C4E78] dark:text-[#63AFE6]',
  },
];

export function SocialStructureSection({ lang }: SocialStructureSectionProps) {
  const copy = UI_COPY[lang].societySection;
  const [selectedTierId, setSelectedTierId] = useState<string>(SOCIAL_TIERS[0].id);

  const selectedIndex = Math.max(
    0,
    SOCIAL_TIERS.findIndex((t) => t.id === selectedTierId),
  );
  const selectedTier = SOCIAL_TIERS[selectedIndex] ?? SOCIAL_TIERS[0];
  const selectedPalette = TIER_PALETTES[selectedIndex % TIER_PALETTES.length];

  const tierWidths = ['max-w-[54%]', 'max-w-[70%]', 'max-w-[86%]', 'max-w-full'];

  return (
    <section
      id="society"
      className="py-16 lg:py-24 border-t border-[#C7DFD3] dark:border-[#1D322E] bg-[#EDF5F1] dark:bg-[#0E1817]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#146356] dark:text-[#44C0A8] mb-2.5">
            {copy.kicker}
          </p>
          <h2 className="text-3xl lg:text-[2.6rem] leading-[1.12] font-semibold text-[#132220] dark:text-[#EFF5F3] tracking-tight">
            {copy.title}
          </h2>
          <p className="mt-3.5 text-base text-[#445955] dark:text-[#A2BAB5] leading-relaxed">
            {copy.lead}
          </p>
        </div>

        {/* Interactive 4-Pigment Social Stratification Pyramid + Editorial Detail Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6">
            <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#146356] dark:text-[#44C0A8] mb-5 font-sans">
              {copy.pyramidHeading}
            </h3>

            <div className="flex flex-col items-center gap-2.5">
              {SOCIAL_TIERS.map((tier, idx) => {
                const isSelected = tier.id === selectedTier.id;
                const pal = TIER_PALETTES[idx % TIER_PALETTES.length];
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={isSelected}
                    className={`w-full ${tierWidths[idx]} rounded-sm border px-5 py-4 text-left transition-all cursor-pointer ${
                      isSelected ? pal.selected : pal.unselected
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-xs font-mono tabular-nums font-semibold ${
                          isSelected ? pal.selectedMeta : pal.unselectedMeta
                        }`}
                      >
                        0{tier.level}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected
                            ? pal.selectedMeta
                            : 'text-[#5A6D69] dark:text-[#8BA39E]'
                        }`}
                      >
                        {tier.sharePercent}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-semibold font-serif leading-snug">
                      {tier.title[lang]}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-6 lg:pl-8 lg:border-l border-[#C7DFD3] dark:border-[#1D322E]">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#C7DFD3] dark:border-[#1D322E]">
              <span
                className={`text-xs font-mono tabular-nums font-semibold ${selectedPalette.accentText}`}
              >
                0{selectedTier.level} / 04 · {selectedTier.sharePercent}
              </span>
            </div>
            <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#132220] dark:text-[#EFF5F3]">
              {selectedTier.title[lang]}
            </h3>
            <p className="mt-3 text-base text-[#2F423E] dark:text-[#C7DBD6] leading-relaxed">
              {selectedTier.role[lang]}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#C7DFD3] dark:border-[#1D322E] space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] font-medium text-[#146356] dark:text-[#44C0A8]">
                  {copy.rightsLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#2F423E] dark:text-[#C7DBD6] leading-relaxed">
                  {selectedTier.rightsAndDuties[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] font-medium text-[#1C4E78] dark:text-[#63AFE6]">
                  {copy.evidenceLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#445955] dark:text-[#A2BAB5] leading-relaxed">
                  {selectedTier.evidence[lang]}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Âu Việt (Mountain Jade) + Lạc Việt (Delta Indigo) Unification Comparison */}
        <div className="mt-16 pt-12 border-t border-[#C7DFD3] dark:border-[#1D322E]">
          <h3 className="text-xs font-medium uppercase tracking-[0.16em] text-[#146356] dark:text-[#44C0A8] mb-8 font-sans">
            {copy.fusionHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ETHNIC_GROUPS.map((group, idx) => {
              const isAuViet = idx === 0;
              return (
                <article
                  key={group.id}
                  className={`p-6 sm:p-7 rounded-sm border ${
                    isAuViet
                      ? 'bg-[#E3F2EB]/85 dark:bg-[#112420] border-[#B6DAC9] dark:border-[#21453D]'
                      : 'bg-[#E6F0F7]/85 dark:bg-[#11202D] border-[#BACFE2] dark:border-[#223D54]'
                  }`}
                >
                  <p
                    className={`text-xs font-mono tabular-nums font-semibold ${
                      isAuViet
                        ? 'text-[#146356] dark:text-[#44C0A8]'
                        : 'text-[#1C4E78] dark:text-[#63AFE6]'
                    }`}
                  >
                    {isAuViet ? 'I · ÂU VIỆT' : 'II · LẠC VIỆT'}
                  </p>
                  <h4 className="mt-1.5 text-2xl font-semibold font-serif text-[#132220] dark:text-[#EFF5F3]">
                    {group.name[lang]}
                  </h4>
                  <dl
                    className={`mt-5 space-y-3.5 text-sm divide-y ${
                      isAuViet
                        ? 'divide-[#C3DFD2] dark:divide-[#1E3B35]'
                        : 'divide-[#C4D7E8] dark:divide-[#1E3548]'
                    }`}
                  >
                    <div className="pt-0">
                      <dt className="text-xs uppercase tracking-[0.12em] text-[#556B66] dark:text-[#8CA6A1]">
                        {copy.regionLabel}
                      </dt>
                      <dd className="mt-1 text-[#132220] dark:text-[#EFF5F3]">
                        {group.region[lang]}
                      </dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs uppercase tracking-[0.12em] text-[#556B66] dark:text-[#8CA6A1]">
                        {copy.leaderLabel}
                      </dt>
                      <dd className="mt-1 text-[#132220] dark:text-[#EFF5F3]">
                        {group.leader[lang]}
                      </dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs uppercase tracking-[0.12em] text-[#556B66] dark:text-[#8CA6A1]">
                        {copy.economyLabel}
                      </dt>
                      <dd className="mt-1 text-[#2E403D] dark:text-[#C5D8D4]">
                        {group.economy[lang]}
                      </dd>
                    </div>
                    <div className="pt-3">
                      <dt className="text-xs uppercase tracking-[0.12em] text-[#556B66] dark:text-[#8CA6A1]">
                        {copy.contributionLabel}
                      </dt>
                      <dd className="mt-1 text-[#2E403D] dark:text-[#C5D8D4] leading-relaxed">
                        {group.contribution[lang]}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
