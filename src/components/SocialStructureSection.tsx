import { useState } from 'react';
import { ETHNIC_GROUPS, SOCIAL_TIERS, UI_COPY } from '../data/content';
import type { Language } from '../types/exhibition';

interface SocialStructureSectionProps {
  lang: Language;
}

export function SocialStructureSection({ lang }: SocialStructureSectionProps) {
  const copy = UI_COPY[lang].societySection;
  const [selectedTierId, setSelectedTierId] = useState<string>(SOCIAL_TIERS[0].id);

  const selectedTier =
    SOCIAL_TIERS.find((t) => t.id === selectedTierId) ?? SOCIAL_TIERS[0];

  const tierWidths = ['max-w-[54%]', 'max-w-[70%]', 'max-w-[86%]', 'max-w-full'];

  return (
    <section
      id="society"
      className="py-16 lg:py-24 border-t border-[#DDD8CE] dark:border-[#2E2A24]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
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

        {/* Interactive Social Stratification Pyramid + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <h3 className="text-sm font-medium uppercase tracking-widest text-[#57524B] dark:text-[#A8A095] mb-5 font-sans">
              {copy.pyramidHeading}
            </h3>

            <div className="flex flex-col items-center gap-3">
              {SOCIAL_TIERS.map((tier, idx) => {
                const isSelected = tier.id === selectedTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setSelectedTierId(tier.id)}
                    aria-pressed={isSelected}
                    className={`w-full ${tierWidths[idx]} rounded-xl border px-5 py-4 text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#8C5A2B] dark:bg-[#D4A359] border-[#754920] dark:border-[#E6BD78] text-[#FFFFFF] dark:text-[#141210] shadow-sm'
                        : 'bg-[#FFFFFF] dark:bg-[#1A1815] border-[#DDD8CE] dark:border-[#2E2A24] text-[#181614] dark:text-[#F2EFE9] hover:border-[#8C5A2B] dark:hover:border-[#D4A359]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected
                            ? 'text-[#F5E6D3] dark:text-[#3A2B12]'
                            : 'text-[#8C5A2B] dark:text-[#D4A359]'
                        }`}
                      >
                        0{tier.level}
                      </span>
                      <span
                        className={`text-xs font-mono tabular-nums ${
                          isSelected
                            ? 'text-[#F5E6D3] dark:text-[#3A2B12]'
                            : 'text-[#7A736A] dark:text-[#8E867B]'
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

          <div className="lg:col-span-6 rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-6 sm:p-8">
            <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[#EAE5DC] dark:border-[#2E2A24]">
              <span className="text-xs font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                0{selectedTier.level} / 04 · {selectedTier.sharePercent}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-semibold text-[#181614] dark:text-[#F2EFE9]">
              {selectedTier.title[lang]}
            </h3>
            <p className="mt-3 text-base text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
              {selectedTier.role[lang]}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#EAE5DC] dark:border-[#2E2A24] space-y-5">
              <div>
                <dt className="text-xs uppercase tracking-wider font-medium text-[#8C5A2B] dark:text-[#D4A359]">
                  {copy.rightsLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                  {selectedTier.rightsAndDuties[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider font-medium text-[#8C5A2B] dark:text-[#D4A359]">
                  {copy.evidenceLabel}
                </dt>
                <dd className="mt-1.5 text-sm text-[#57524B] dark:text-[#A8A095] leading-relaxed">
                  {selectedTier.evidence[lang]}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Au Viet + Lac Viet Unification Comparison */}
        <div className="mt-14 pt-10 border-t border-[#DDD8CE] dark:border-[#2E2A24]">
          <h3 className="text-sm font-medium uppercase tracking-widest text-[#57524B] dark:text-[#A8A095] mb-6 font-sans">
            {copy.fusionHeading}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ETHNIC_GROUPS.map((group, idx) => (
              <article
                key={group.id}
                className="rounded-xl border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#FFFFFF] dark:bg-[#1A1815] p-6 sm:p-7"
              >
                <p className="text-xs font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                  {idx === 0 ? '01' : '02'}
                </p>
                <h4 className="mt-1.5 text-2xl font-semibold text-[#181614] dark:text-[#F2EFE9]">
                  {group.name[lang]}
                </h4>
                <dl className="mt-5 space-y-3.5 text-sm divide-y divide-[#EAE5DC] dark:divide-[#2E2A24]">
                  <div className="pt-0">
                    <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                      {copy.regionLabel}
                    </dt>
                    <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                      {group.region[lang]}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                      {copy.leaderLabel}
                    </dt>
                    <dd className="mt-1 text-[#181614] dark:text-[#F2EFE9]">
                      {group.leader[lang]}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                      {copy.economyLabel}
                    </dt>
                    <dd className="mt-1 text-[#3D3934] dark:text-[#CFC8BC]">
                      {group.economy[lang]}
                    </dd>
                  </div>
                  <div className="pt-3">
                    <dt className="text-xs uppercase tracking-wider text-[#7A736A] dark:text-[#8E867B]">
                      {copy.contributionLabel}
                    </dt>
                    <dd className="mt-1 text-[#3D3934] dark:text-[#CFC8BC] leading-relaxed">
                      {group.contribution[lang]}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
