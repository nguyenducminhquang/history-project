import { lazy, Suspense, useEffect, useState } from 'react';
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
import { STORY_UI_COPY } from './data/citadelContent';
import type { AchievementItem, Language, ThemeMode } from './types/exhibition';
import { resolveNextTheme } from './utils/exhibitionLogic';
import { HistoricalTimelineSection } from './components/HistoricalTimelineSection';
import { LegendSection } from './components/LegendSection';
import { InteractiveMapSection } from './components/InteractiveMapSection';
import { SocialStructureSection } from './components/SocialStructureSection';
import { AchievementsSection } from './components/AchievementsSection';
import { PreservationSection } from './components/PreservationSection';
import { AudioGuideBar, type CustomAudioNote } from './components/AudioGuideBar';
import {
  ViewerErrorBoundary,
  ViewerLoadingFallback,
} from './components/ViewerErrorBoundary';

// Code-split heavy Three.js 3D pavilions so initial hero paint is fast
const CoLoaCitadel3D = lazy(() => import('./components/CoLoaCitadel3D'));
const NoLienChauViewer = lazy(() => import('./components/NoLienChauViewer'));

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
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const copy = UI_COPY[lang];
  const storyCopy = STORY_UI_COPY[lang];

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

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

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

  const navItems = [
    { href: '#citadel-3d', label: copy.nav.overview },
    { href: '#timeline', label: copy.nav.crossbow },
    { href: '#crossbow', label: copy.nav.map },
    { href: '#map', label: copy.nav.society },
    { href: '#preservation', label: copy.nav.achievements },
  ];

  const heroMetricAccents = [
    {
      valueClass: 'text-[#B33224] dark:text-[#EE6E5E]',
      barClass: 'bg-[#B33224] dark:bg-[#EE6E5E]',
    },
    {
      valueClass: 'text-[#146356] dark:text-[#44C0A8]',
      barClass: 'bg-[#146356] dark:bg-[#44C0A8]',
    },
    {
      valueClass: 'text-[#B87D1E] dark:text-[#E8B857]',
      barClass: 'bg-[#B87D1E] dark:bg-[#E8B857]',
    },
    {
      valueClass: 'text-[#1C4E78] dark:text-[#63AFE6]',
      barClass: 'bg-[#1C4E78] dark:bg-[#63AFE6]',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EE] dark:bg-[#0E1418] text-[#172026] dark:text-[#F1EFEA] transition-colors duration-200">
      {/* Sticky Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b border-[#D8D0C0] dark:border-[#24323C] bg-[#FAF7F0]/96 dark:bg-[#0E1418]/96">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#overview"
            className="font-serif text-xl font-semibold tracking-tight text-[#B33224] dark:text-[#E8B857] whitespace-nowrap shrink-0"
          >
            {copy.brand}
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D4B54] dark:text-[#B4C1C9]"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#B33224] dark:hover:text-[#E8B857] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (Audio Guide) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAudioOpen((v) => !v)}
              aria-pressed={audioOpen}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-sm bg-[#B33224] dark:bg-[#E5B454] text-[#FFFFFF] dark:text-[#121619] hover:bg-[#95261A] dark:hover:bg-[#F0C46B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Headphones className="w-4 h-4" aria-hidden="true" />
              <span>{copy.audioCta}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden p-2 rounded-sm border border-[#D4CBB8] dark:border-[#2A3944] text-[#172026] dark:text-[#F1EFEA] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Polychrome Exhibition Scroll Progress Hairline (Vermilion -> Bronze Gold -> Jade -> Indigo) */}
        <div
          aria-hidden="true"
          className="h-[3px] w-full bg-[#EAE3D5] dark:bg-[#19232B] overflow-hidden"
        >
          <div
            className="h-full bg-gradient-to-r from-[#B33224] via-[#D4972A] via-60% to-[#146356] dark:from-[#EE6E5E] dark:via-[#E8B857] dark:to-[#44C0A8] transition-[width] duration-75"
            style={{ width: `${Math.round(scrollProgress * 100)}%` }}
          />
        </div>

        {/* Mobile Drawer Nav */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#D8D0C0] dark:border-[#24323C] bg-[#FAF7F0] dark:bg-[#0E1418] px-4 py-3 flex flex-col gap-1.5 text-sm font-medium"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 px-2.5 rounded-sm text-[#172026] dark:text-[#F1EFEA] hover:bg-[#EAE5D8] dark:hover:bg-[#18232B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Operational Utility Ribbon — Rich Royal River-Indigo & Gilded Gold Band */}
      <div className="border-b border-[#1D4862] dark:border-[#203544] bg-[#133245] dark:bg-[#10222E] text-[#E6EFF4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[#C2D7E4]">
            <span className="font-mono tabular-nums font-medium text-[#F0C46B]">
              {copy.utility.era}
            </span>
            <span aria-hidden="true" className="text-[#5F8BA5]">·</span>
            <span>{copy.utility.location}</span>
          </div>

          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="flex items-center gap-1.5" role="group" aria-label={copy.utility.languageLabel}>
              <Globe className="w-3.5 h-3.5 text-[#7CC2B5]" aria-hidden="true" />
              {LANGUAGES.map((item) => {
                const active = lang === item.code;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    aria-pressed={active}
                    className={`px-2 py-1 rounded-sm font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#E5B454] text-[#111C24]'
                        : 'text-[#C2D7E4] hover:text-[#FFFFFF] hover:bg-[#1D455E]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <span className="h-3.5 w-px bg-[#285672]" aria-hidden="true" />

            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={handleToggleTheme}
              aria-label={`${copy.utility.themeLabel}: ${theme === 'dark' ? copy.utility.light : copy.utility.dark}`}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border border-[#2D607D] bg-[#194058] text-[#F2F6F8] hover:border-[#E5B454] hover:bg-[#1F4E6B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F0C46B]" aria-hidden="true" />
                  <span>{copy.utility.light}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#7CC2B5]" aria-hidden="true" />
                  <span>{copy.utility.dark}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <main>
        {/* Editorial Museum Hero — Sunlit Ivory, Jade & Imperial Lacquer Diptych */}
        <section
          id="overview"
          className="scroll-mt-16 py-9 lg:py-13 bg-gradient-to-b from-[#FBF7EC] via-[#F7F3E8] to-[#F3EFE4] dark:from-[#121D26] dark:via-[#10181F] dark:to-[#0E1418]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Narrative Column */}
              <div className="lg:col-span-6 flex flex-col justify-between lg:pt-2">
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#146356] dark:text-[#44C0A8]">
                    {copy.hero.kicker}
                  </p>
                  <h1 className="mt-3.5 text-[clamp(2.35rem,4.1vw,3.65rem)] leading-[1.06] font-semibold text-[#16222B] dark:text-[#F6F3EC] tracking-tight">
                    {copy.hero.title}
                  </h1>
                  <p className="mt-5 text-base sm:text-lg text-[#434F57] dark:text-[#C1CCD4] leading-relaxed max-w-xl">
                    {copy.hero.subtitle}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <a
                    href="#citadel-3d"
                    className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold rounded-sm bg-[#B33224] dark:bg-[#E5B454] text-[#FFFFFF] dark:text-[#11171B] hover:bg-[#95261A] dark:hover:bg-[#F0C46B] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{copy.hero.primaryCta}</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleOpenAudioTour}
                    className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-sm border border-[#146356]/45 dark:border-[#44C0A8]/45 bg-[#146356]/8 dark:bg-[#146356]/20 text-[#124F45] dark:text-[#7CE0CB] hover:bg-[#146356]/16 dark:hover:bg-[#146356]/32 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Headphones className="w-4 h-4 text-[#146356] dark:text-[#44C0A8]" aria-hidden="true" />
                    <span>{copy.hero.secondaryCta}</span>
                  </button>
                </div>
              </div>

              {/* Right Authentic Cổ Loa Architectural Diptych */}
              <figure className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-12 overflow-hidden rounded-sm border border-[#CBBF9E] dark:border-[#293B47] bg-[#16222B] h-[230px] sm:h-[285px]">
                    <img
                      src="/assets/aistudio/thanh-co-loa-1__1__95cb9dbe.webp"
                      alt={copy.hero.caption}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-7 overflow-hidden rounded-sm border border-[#A8C9C1] dark:border-[#24433E] bg-[#16222B] h-[145px] sm:h-[168px]">
                    <img
                      src="/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu_24062634.webp"
                      alt="Aerial view of Đền Thượng and Giếng Ngọc (Pearl Well) at Cổ Loa Citadel"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 overflow-hidden rounded-sm border border-[#D4B3A9] dark:border-[#472B27] bg-[#16222B] h-[145px] sm:h-[168px]">
                    <img
                      src="/assets/aistudio/thanh-co-loa-1_91a9f1f3.webp"
                      alt="Ceremonial stone axis leading into Đền Thượng inside Cổ Loa Inner Citadel"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <figcaption className="mt-2.5 text-xs font-serif italic text-[#4E5B63] dark:text-[#9DB0BC] leading-relaxed">
                  {copy.hero.caption}
                </figcaption>
              </figure>
            </div>

            {/* Full-Width 4-Column Polychrome Proof Strip (Vermilion · Jade · Bronze Gold · River Indigo) */}
            <div className="mt-9 pt-6 border-t border-[#D8CEBC] dark:border-[#22313B] grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
              {copy.hero.metrics.map((m, idx) => {
                const accent = heroMetricAccents[idx % heroMetricAccents.length];
                return (
                  <div key={m.label}>
                    <div className={`w-8 h-[3px] rounded-full mb-3 ${accent.barClass}`} aria-hidden="true" />
                    <p className={`text-2xl sm:text-[1.75rem] font-semibold font-mono tabular-nums ${accent.valueClass}`}>
                      {m.value}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#172026] dark:text-[#F1EFEA]">
                      {m.label}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5E6A72] dark:text-[#96A8B4]">
                      {m.context}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Chapter 01 — Interactive 3D Cổ Loa Citadel Archaeological Reconstruction */}
        <ViewerErrorBoundary
          fallbackMessage={storyCopy.error3d}
          fallbackImage="/assets/aistudio/th_nh-c_-loa-h_-n_i-ivivu-3_f0afed20.webp"
        >
          <Suspense fallback={<ViewerLoadingFallback label={storyCopy.loading3d} />}>
            <CoLoaCitadel3D lang={lang} theme={theme} />
          </Suspense>
        </ViewerErrorBoundary>

        {/* Chapter 02 — Historical Context & Animated Timeline */}
        <HistoricalTimelineSection lang={lang} />

        {/* Chapter 03 — Legend of An Dương Vương & Mỵ Châu – Trọng Thủy (Dark Lacquer Band) */}
        <LegendSection lang={lang} />

        {/* Chapter 04 — Interactive 3D Nỏ Liên Châu Multi-Bolt Crossbow */}
        <ViewerErrorBoundary
          fallbackMessage={storyCopy.error3d}
          fallbackImage="/assets/aistudio/image_e8661344.png"
        >
          <Suspense fallback={<ViewerLoadingFallback label={storyCopy.loading3d} />}>
            <NoLienChauViewer lang={lang} theme={theme} />
          </Suspense>
        </ViewerErrorBoundary>

        {/* Chapter 05 — Interactive Topographic, Geographic & Natural Conditions Map */}
        <InteractiveMapSection lang={lang} />

        {/* Chapter 06 — Social Structure & Âu Việt – Lạc Việt Union */}
        <SocialStructureSection lang={lang} />

        {/* Chapter 07 — Archaeological Discoveries & Representative Achievements */}
        <AchievementsSection lang={lang} onListenArtifact={handleListenArtifact} />

        {/* Chapter 08 — Present-Day Preservation & Architectural Photography Essay */}
        <PreservationSection lang={lang} />
      </main>

      {/* Deep Royal Indigo-Lacquer Archival Footer */}
      <footer className="border-t-2 border-[#B87D1E]/60 dark:border-[#E5B454]/40 bg-[#133245] dark:bg-[#0A131A] text-[#DDE8EF] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <p className="text-[#F0E8D8]">{copy.footer.note}</p>
          <p className="text-[#9AB7C9]">{copy.footer.sources}</p>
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
