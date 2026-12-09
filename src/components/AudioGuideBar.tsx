import { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  ChevronUp,
  Headphones,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  X,
} from 'lucide-react';
import { AUDIO_CHAPTERS, UI_COPY } from '../data/content';
import type { Language } from '../types/exhibition';
import {
  formatTimeMMSS,
  getActiveSubtitle,
  getSpeechLangTag,
} from '../utils/exhibitionLogic';

export interface CustomAudioNote {
  title: string;
  script: string;
  durationSec: number;
}

interface AudioGuideBarProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  customNote: CustomAudioNote | null;
  onClearCustomNote: () => void;
  autoPlaySignal: number;
}

/**
 * Plays a gentle synthesized Dong Son bronze bell chime via Web Audio API (zero external audio files).
 */
function playBronzeChime() {
  try {
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const partials = [
      { freq: 392, gain: 0.14, decay: 1.8 },
      { freq: 786, gain: 0.06, decay: 1.1 },
      { freq: 1175, gain: 0.03, decay: 0.7 },
    ];

    partials.forEach(({ freq, gain, decay }) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(gain, now + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });

    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 2200);
  } catch {
    // AudioContext may be restricted before user gesture
  }
}

export function AudioGuideBar({
  lang,
  isOpen,
  onClose,
  customNote,
  onClearCustomNote,
  autoPlaySignal,
}: AudioGuideBarProps) {
  const copy = UI_COPY[lang].audioGuide;
  const [chapterIndex, setChapterIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [rate, setRate] = useState<number>(1);
  const [chimeEnabled, setChimeEnabled] = useState<boolean>(true);
  const [expandedList, setExpandedList] = useState<boolean>(false);

  const activeChapter = AUDIO_CHAPTERS[chapterIndex] ?? AUDIO_CHAPTERS[0];
  const currentTitle = customNote ? customNote.title : `${activeChapter.number}. ${activeChapter.title[lang]}`;
  const currentScript = customNote ? customNote.script : activeChapter.script[lang];
  const totalDuration = customNote ? customNote.durationSec : activeChapter.durationSec;

  const progress = Math.min(1, elapsedSec / Math.max(1, totalDuration));
  const subtitle = getActiveSubtitle(currentScript, progress);

  const timerRef = useRef<number | null>(null);

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech cancellation quirk
      }
    }
  };

  const startPlayback = (scriptText: string, speechRate: number, withChime: boolean) => {
    stopSpeech();
    if (withChime) {
      playBronzeChime();
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        const utterance = new SpeechSynthesisUtterance(scriptText);
        const langTag = getSpeechLangTag(lang);
        utterance.lang = langTag;
        utterance.rate = speechRate;

        const voices = window.speechSynthesis.getVoices();
        const prefix = langTag.split('-')[0].toLowerCase();
        const match = voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
        if (match) {
          utterance.voice = match;
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        // Subtitle timer still runs cleanly even if speech synthesis is unavailable
      }
    }
  };

  // Handle explicit autoplay signal (e.g. clicking "Listen" on an artifact or Hero CTA)
  useEffect(() => {
    if (autoPlaySignal > 0 && isOpen) {
      setElapsedSec(0);
      setIsPlaying(true);
      startPlayback(currentScript, rate, chimeEnabled);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlaySignal]);

  // Stop speech when language switches or drawer closes
  useEffect(() => {
    if (!isOpen) {
      stopSpeech();
      setIsPlaying(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isPlaying) {
      setElapsedSec(0);
      startPlayback(currentScript, rate, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, chapterIndex, rate, customNote]);

  // Deterministic synchronized timer for transcript & progress bar
  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = window.setInterval(() => {
      setElapsedSec((prev) => {
        const next = prev + 0.25 * rate;
        if (next >= totalDuration) {
          stopSpeech();
          setIsPlaying(false);
          return totalDuration;
        }
        return next;
      });
    }, 250);

    return () => {
      if (timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isPlaying, rate, totalDuration]);

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  if (!isOpen) return null;

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
    } else {
      if (elapsedSec >= totalDuration) {
        setElapsedSec(0);
      }
      setIsPlaying(true);
      startPlayback(currentScript, rate, chimeEnabled);
    }
  };

  const handleSelectChapter = (idx: number) => {
    onClearCustomNote();
    setChapterIndex(idx);
    setElapsedSec(0);
    setIsPlaying(true);
    const targetSection = AUDIO_CHAPTERS[idx]?.sectionId;
    if (targetSection) {
      document.getElementById(targetSection)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    const nextIdx = (chapterIndex - 1 + AUDIO_CHAPTERS.length) % AUDIO_CHAPTERS.length;
    handleSelectChapter(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = (chapterIndex + 1) % AUDIO_CHAPTERS.length;
    handleSelectChapter(nextIdx);
  };

  const cycleRate = () => {
    setRate((r) => (r === 1 ? 1.15 : r === 1.15 ? 0.9 : 1));
  };

  return (
    <aside
      aria-label={copy.title}
      data-testid="audio-guide-bar"
      data-playing={isPlaying ? 'true' : 'false'}
      className="fixed bottom-3 right-3 left-3 sm:left-auto sm:bottom-auto sm:top-[76px] sm:right-6 sm:w-[400px] z-40 rounded-xl border border-[#BBD4CD] dark:border-[#254440] bg-[#FAF8F3] dark:bg-[#111D22] shadow-xl overflow-hidden"
    >
      {/* Expandable Chapter Drawer */}
      {expandedList && (
        <div className="max-h-56 overflow-y-auto border-b border-[#D2E2DD] dark:border-[#1E333B] bg-[#EEF5F2] dark:bg-[#0D171C] p-3">
          <p className="text-[11px] font-medium uppercase tracking-widest text-[#146356] dark:text-[#44C0A8] px-2 mb-2">
            {copy.chaptersHeading}
          </p>
          <div className="space-y-1">
            {AUDIO_CHAPTERS.map((ch, idx) => {
              const active = !customNote && idx === chapterIndex;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#146356] dark:bg-[#44C0A8] text-white dark:text-[#0B1715] font-medium'
                      : 'text-[#172026] dark:text-[#DCE6EC] hover:bg-[#DFECE8] dark:hover:bg-[#17272E]'
                  }`}
                >
                  <span className="truncate">
                    <span className="font-mono tabular-nums mr-2">{ch.number}</span>
                    {ch.title[lang]}
                  </span>
                  <span className="font-mono tabular-nums opacity-75 shrink-0">
                    {formatTimeMMSS(ch.durationSec)}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 px-2 text-[11px] text-[#536872] dark:text-[#8CA4B0]">
            {copy.voiceNote}
          </p>
        </div>
      )}

      {/* Compact Player Body */}
      <div className="p-3.5 sm:p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#146356] dark:text-[#44C0A8]">
              <Headphones className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{copy.title}</span>
            </div>
            <p className="mt-0.5 text-sm font-semibold text-[#172026] dark:text-[#F1EFEA] truncate">
              {currentTitle}
            </p>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setExpandedList((v) => !v)}
              aria-label={copy.chaptersHeading}
              aria-expanded={expandedList}
              className="p-1.5 rounded-md text-[#475963] dark:text-[#9CB0BC] hover:bg-[#E7F0EC] dark:hover:bg-[#192A32] cursor-pointer"
            >
              {expandedList ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setIsPlaying(false);
                onClose();
              }}
              aria-label={copy.close}
              className="p-1.5 rounded-md text-[#475963] dark:text-[#9CB0BC] hover:bg-[#E7F0EC] dark:hover:bg-[#192A32] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Synchronized Live Subtitle Caption */}
        <p
          aria-live="polite"
          className="mt-2.5 text-xs text-[#394852] dark:text-[#C5D2DA] leading-relaxed line-clamp-2 min-h-[2.25rem]"
        >
          {subtitle}
        </p>

        {/* Progress Bar */}
        <div className="mt-2.5 flex items-center gap-2.5">
          <span className="text-[11px] font-mono tabular-nums text-[#5D6E78] dark:text-[#8FA4B0]">
            {formatTimeMMSS(elapsedSec)}
          </span>
          <div className="flex-1 h-1.5 rounded-full bg-[#DCE6E2] dark:bg-[#1D2D36] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#B33224] via-[#D4972A] to-[#146356] dark:from-[#EE6E5E] dark:via-[#E8B857] dark:to-[#44C0A8] transition-all duration-200"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="text-[11px] font-mono tabular-nums text-[#5D6E78] dark:text-[#8FA4B0]">
            {formatTimeMMSS(totalDuration)}
          </span>
        </div>

        {/* Transport & Preferences Controls */}
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrev}
              aria-label={copy.prev}
              className="p-2 rounded-md text-[#475963] dark:text-[#9CB0BC] hover:bg-[#E7F0EC] dark:hover:bg-[#192A32] cursor-pointer"
            >
              <SkipBack className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? copy.pause : copy.play}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#B33224] dark:bg-[#E5B454] text-white dark:text-[#11171B] hover:bg-[#95261A] dark:hover:bg-[#F0C46B] transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.pause}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.play}</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={copy.next}
              className="p-2 rounded-md text-[#475963] dark:text-[#9CB0BC] hover:bg-[#E7F0EC] dark:hover:bg-[#192A32] cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={cycleRate}
              aria-label={`${copy.speedLabel}: ${rate}x`}
              className="px-2 py-1 text-xs font-mono tabular-nums rounded-md border border-[#C6D6D1] dark:border-[#263C45] text-[#172026] dark:text-[#F1EFEA] hover:border-[#146356] cursor-pointer"
            >
              {rate}x
            </button>
            <button
              type="button"
              onClick={() => setChimeEnabled((v) => !v)}
              aria-pressed={chimeEnabled}
              aria-label={copy.chimeToggle}
              title={copy.chimeToggle}
              className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                chimeEnabled
                  ? 'border-[#B87D1E] dark:border-[#E5B454] bg-[#B87D1E]/10 text-[#B87D1E] dark:text-[#E5B454]'
                  : 'border-[#C6D6D1] dark:border-[#263C45] text-[#7A8C96]'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
