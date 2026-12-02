import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  Globe,
  Headphones,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { UI_COPY } from './data/content';
import type { AchievementItem, Language, ThemeMode } from './types/exhibition';
import { resolveNextTheme } from './utils/exhibitionLogic';
import { NoLienChauViewer } from './components/NoLienChauViewer';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { SocialStructureSection } from './components/SocialStructureSection';
import { AchievementsSection } from './components/AchievementsSection';
import { AudioGuideBar, type CustomAudioNote } from './components/AudioGuideBar';

const LANGUAGES: Array<{ code: Language; label: string }> = [
  { code: 'vi', label: 'VI' },
  { code: 'en', label: 'EN' },
  { code: 'fr', label: 'FR' },
];

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('aulac-lang');
      if (saved === 'vi' || saved === 'en' || saved === 'fr') return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'vi';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('aulac-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage access restrictions
    }
    return 'light';
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [audioOpen, setAudioOpen] = useState<boolean>(false);
  const [autoPlaySignal, setAutoPlaySignal] = useState<number>(0);
  const [customAudioNote, setCustomAudioNote] = useState<CustomAudioNote | null>(null);

  const copy = UI_COPY[lang];

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('aulac-theme', theme);
    } catch {
      // Ignore storage access restrictions
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('aulac-lang', lang);
    } catch {
      // Ignore storage access restrictions
    }
  }, [lang]);

  const handleToggleTheme = () => {
    setTheme((prev) => resolveNextTheme(prev));
  };

  const handleOpenAudioTour = () => {
    setCustomAudioNote(null);
    setAudioOpen(true);
    setAutoPlaySignal((n) => n + 1);
  };

  const handleListenArtifact = (item: AchievementItem) => {
    const script = `${item.title[lang]}. ${item.summary[lang]} ${item.significance[lang]} ${item.archaeologicalDetail[lang]}`;
    setCustomAudioNote({
      title: `${item.accessionNo} · ${item.title[lang]}`,
      script,
      durationSec: 36,
    });
    setAudioOpen(true);
    setAutoPlaySignal((n) => n + 1);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] dark:bg-[#11100E] text-[#181614] dark:text-[#F2EFE9] transition-colors duration-200">
      {/* Sticky Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-[#DDD8CE] dark:border-[#2E2A24] bg-[#F7F6F2]/95 dark:bg-[#11100E]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="font-serif text-xl font-semibold tracking-tight text-[#181614] dark:text-[#F2EFE9] whitespace-nowrap shrink-0"
          >
            {copy.brand}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57524B] dark:text-[#A8A095]"
          >
            <a
              href="#overview"
              className="hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.overview}
            </a>
            <a
              href="#crossbow"
              className="hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.crossbow}
            </a>
            <a
              href="#map"
              className="hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.map}
            </a>
            <a
              href="#society"
              className="hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.society}
            </a>
            <a
              href="#achievements"
              className="hover:text-[#181614] dark:hover:text-[#F2EFE9] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.achievements}
            </a>
          </nav>

          {/* Zone 3: 1 primary action (Audio Guide) + mobile menu button on small viewports */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAudioOpen((v) => !v)}
              aria-pressed={audioOpen}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-[#8C5A2B] dark:bg-[#D4A359] text-[#FFFFFF] dark:text-[#141210] hover:bg-[#754920] dark:hover:bg-[#E0B36B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-4 h-4" aria-hidden="true" />
              <span>{copy.audioCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-lg border border-[#DDD8CE] dark:border-[#2E2A24] text-[#181614] dark:text-[#F2EFE9] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#DDD8CE] dark:border-[#2E2A24] bg-[#F7F6F2] dark:bg-[#11100E] px-4 py-3 flex flex-col gap-2 text-sm font-medium"
          >
            {(
              [
                ['#overview', copy.nav.overview],
                ['#crossbow', copy.nav.crossbow],
                ['#map', copy.nav.map],
                ['#society', copy.nav.society],
                ['#achievements', copy.nav.achievements],
              ] as const
            ).map(([href, label]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2 rounded-md text-[#181614] dark:text-[#F2EFE9] hover:bg-[#EAE5DC] dark:hover:bg-[#1E1B17]"
              >
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Operational Utility Ribbon (Museum Pattern A: Chronology + Multilingual + Dark Mode) */}
      <div className="border-b border-[#DDD8CE] dark:border-[#2E2A24] bg-[#EFECE6] dark:bg-[#161411]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[#57524B] dark:text-[#A8A095]">
            <span className="font-mono tabular-nums text-[#181614] dark:text-[#F2EFE9]">
              {copy.utility.era}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.utility.location}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1.5" role="group" aria-label={copy.utility.languageLabel}>
              <Globe className="w-3.5 h-3.5 text-[#7A736A] dark:text-[#8E867B]" aria-hidden="true" />
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-pressed={active}
                    className={`px-2 py-1 rounded font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#181614] dark:bg-[#F2EFE9] text-[#F7F6F2] dark:text-[#11100E]'
                        : 'text-[#57524B] dark:text-[#A8A095] hover:text-[#181614] dark:hover:text-[#F2EFE9]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <span className="h-3.5 w-px bg-[#CFC7B9] dark:bg-[#2E2A24]" aria-hidden="true" />

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={`${copy.utility.themeLabel}: ${theme === 'dark' ? copy.utility.light : copy.utility.dark}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-[#CFC7B9] dark:border-[#342F28] bg-[#F7F6F2] dark:bg-[#1E1B17] text-[#181614] dark:text-[#F2EFE9] hover:border-[#8C5A2B] dark:hover:border-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#D4A359]" aria-hidden="true" />
                  <span>{copy.utility.light}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#8C5A2B]" aria-hidden="true" />
                  <span>{copy.utility.dark}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <main>
        {/* Editorial Museum Hero */}
        <section id="overview" className="py-12 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-widest uppercase text-[#8C5A2B] dark:text-[#D4A359]">
                    {copy.hero.kicker}
                  </p>
                  <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-semibold text-[#181614] dark:text-[#F2EFE9] tracking-tight">
                    {copy.hero.title}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#4A453E] dark:text-[#BEB7AA] leading-relaxed max-w-xl">
                    {copy.hero.subtitle}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#crossbow"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-lg bg-[#8C5A2B] dark:bg-[#D4A359] text-[#FFFFFF] dark:text-[#141210] hover:bg-[#754920] dark:hover:bg-[#E0B36B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleOpenAudioTour}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-[#CFC7B9] dark:border-[#342F28] text-[#181614] dark:text-[#F2EFE9] hover:border-[#8C5A2B] dark:hover:border-[#D4A359] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Headphones className="w-4 h-4 text-[#8C5A2B] dark:text-[#D4A359]" aria-hidden="true" />
                    <span>{copy.hero.secondaryCta}</span>
                  </button>
                </div>
              </div>

              {/* Right Authentic Museum Reference Photograph */}
              <figure className="lg:col-span-6 flex flex-col">
                <div className="flex-1 rounded-xl overflow-hidden border border-[#DDD8CE] dark:border-[#2E2A24] bg-[#2B170F] min-h-[280px]">
                  <img
                    src="/assets/aistudio/image_e8661344.png"
                    alt={copy.hero.caption}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#57524B] dark:text-[#A8A095]">
                  {copy.hero.caption}
                </figcaption>
              </figure>
            </div>

            {/* Full-Width 4-Column Quantitative Proof Strip */}
            <div className="mt-12 pt-8 border-t border-[#DDD8CE] dark:border-[#2E2A24] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {copy.hero.metrics.map((m) => (
                <div key={m.label}>
                  <p className="text-2xl sm:text-3xl font-semibold font-mono tabular-nums text-[#8C5A2B] dark:text-[#D4A359]">
                    {m.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#181614] dark:text-[#F2EFE9]">
                    {m.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#7A736A] dark:text-[#8E867B]">
                    {m.context}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 01. Interactive 3D No Lien Chau Pavilion */}
        <NoLienChauViewer lang={lang} theme={theme} />

        {/* 02. Interactive Topographic, Geographic & Natural Conditions Map */}
        <InteractiveMapSection lang={lang} />

        {/* 03. Social Structure & Au Viet - Lac Viet Union */}
        <SocialStructureSection lang={lang} />

        {/* 04. Curated Achievements Catalog */}
        <AchievementsSection lang={lang} onListenArtifact={handleListenArtifact} />
      </main>

      {/* Quiet Archival Footer */}
      <footer className="border-t border-[#DDD8CE] dark:border-[#2E2A24] bg-[#EFECE6] dark:bg-[#151310] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#57524B] dark:text-[#A8A095]">
          <p>{copy.footer.note}</p>
          <p className="text-[#7A736A] dark:text-[#8E867B]">{copy.footer.sources}</p>
        </div>
      </footer>

      {/* Multilingual Audio Guide Drawer */}
      <AudioGuideBar
        lang={lang}
        isOpen={audioOpen}
        onClose={() => setAudioOpen(false)}
        customNote={customAudioNote}
        onClearCustomNote={() => setCustomAudioNote(null)}
        autoPlaySignal={autoPlaySignal}
      />
    </div>
  );
}
