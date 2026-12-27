import { useState, useEffect, useRef, type MouseEvent } from 'react';
import {
  Check,
  ChevronRight,
  Copy,
  ExternalLink,
  Home,
  Pencil,
  Phone,
  RefreshCw,
} from 'lucide-react';
import { AppLink } from '../components/AppLink';
import {
  AiBotAnimatedIcon,
  GoogleLogoIcon,
  JustdialLogoIcon,
  WhatsAppLogoIcon,
} from '../components/Icons';
import type confettiFn from 'canvas-confetti';
import { OptimizedImage } from '../components/OptimizedImage';
import plumbingFittingsImg from '../assets/images/review_plumbing_fittings_1797065527201.webp';
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_TEL } from '../data/plumbingData';
import {
  CHATGPT_ASSISTANT_URL,
  GOOGLE_REVIEW_URL,
  JUSTDIAL_REVIEW_URL,
  REVIEW_CHIPS,
  REVIEW_PAGE_WHATSAPP_LINK,
  REVIEW_UI_COPY,
  ReviewLanguage,
  ReviewStyle,
  generateReviewDraft,
  getFreshSessionVariationSeed,
  stripTrailingStars,
} from '../data/reviewData';

const BURST_PARTICLE_COLORS = [
  'bg-gradient-to-br from-[#FDE047] to-[#D97706] w-2.5 h-2 rounded-[2px]',
  'bg-[#1C6ED5] w-2.5 h-2.5 rounded-full',
  'bg-gradient-to-br from-[#34D399] to-[#059669] w-2 h-3 rounded-[2px]',
  'bg-gradient-to-br from-white to-slate-300 w-2.5 h-2 rounded-[2px]',
  'bg-gradient-to-br from-[#FBBF24] to-[#B45309] w-3 h-1.5 rounded-[2px]',
  'bg-[#FF6D00] w-2.5 h-2.5 rounded-full',
  'bg-gradient-to-br from-[#38BDF8] to-[#0284C7] w-2.5 h-1.5 rounded-[2px]',
  'bg-[#F59E0B] w-2.5 h-2.5 rounded-full',
  'bg-gradient-to-br from-[#F472B6] to-[#DB2777] w-2 h-3 rounded-[2px]',
  'bg-[#002B5C] w-2.5 h-1.5 rounded-[2px]',
  'bg-[#FF6D00] w-2.5 h-2.5 rounded-full',
  'bg-gradient-to-br from-[#FDE047] to-[#D97706] w-3 h-1.5 rounded-[2px]',
] as const;

const SPARKLE_GLINT_COLORS = [
  'text-[#F59E0B]',
  'text-[#FDE047]',
  'text-[#38BDF8]',
  'text-[#F59E0B]',
  'text-[#34D399]',
  'text-[#FBBF24]',
] as const;

const SIDE_BURST_COLORS = [
  'bg-gradient-to-br from-[#FDE047] to-[#D97706] w-2.5 h-2 rounded-[2px]',
  'bg-[#1C6ED5] w-2.5 h-2.5 rounded-full',
  'bg-[#FF6D00] w-2 h-3 rounded-[2px]',
  'bg-gradient-to-br from-[#34D399] to-[#059669] w-2.5 h-2.5 rounded-full',
  'bg-gradient-to-br from-white to-slate-300 w-3 h-1.5 rounded-[2px]',
  'bg-[#002B5C] w-2.5 h-2.5 rounded-full',
] as const;

const TOP_CONFETTI_PIECES = [
  'bg-[#F59E0B] w-2.5 h-4 rounded-[2px]',
  'bg-[#1C6ED5] w-2 h-3.5 rounded-[2px]',
  'bg-[#137A39] w-3 h-2 rounded-[2px]',
  'bg-[#FF6D00] w-2.5 h-3.5 rounded-[2px]',
  'bg-[#EC4899] w-2 h-4 rounded-[2px]',
  'bg-[#FBBF24] w-3 h-2.5 rounded-[2px]',
  'bg-[#0877B9] w-2.5 h-4 rounded-[2px]',
  'bg-[#10B981] w-2 h-3.5 rounded-[2px]',
  'bg-[#002B5C] w-2.5 h-3 rounded-[2px]',
  'bg-[#F59E0B] w-2 h-4 rounded-[2px]',
  'bg-[#1C6ED5] w-3 h-2 rounded-[2px]',
  'bg-[#FF6D00] w-2.5 h-3.5 rounded-[2px]',
  'bg-[#137A39] w-2 h-4 rounded-[2px]',
  'bg-[#EC4899] w-3 h-2.5 rounded-[2px]',
  'bg-[#FBBF24] w-2.5 h-3.5 rounded-[2px]',
  'bg-[#0877B9] w-2 h-4 rounded-[2px]',
  'bg-[#10B981] w-3 h-2 rounded-[2px]',
  'bg-[#F59E0B] w-2.5 h-3.5 rounded-[2px]',
  'bg-[#1C6ED5] w-2 h-4 rounded-[2px]',
  'bg-[#FF6D00] w-3 h-2.5 rounded-[2px]',
  'bg-[#137A39] w-2.5 h-3.5 rounded-[2px]',
  'bg-[#002B5C] w-2 h-4 rounded-[2px]',
  'bg-[#FBBF24] w-2.5 h-3 rounded-[2px]',
  'bg-[#EC4899] w-2.5 h-4 rounded-[2px]',
] as const;

function TopConfettiShower({ showerKey }: { showerKey: number }) {
  return (
    <div
      key={showerKey}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 overflow-hidden"
    >
      {TOP_CONFETTI_PIECES.map((pieceClass, idx) => (
        <span
          key={`top-confetti-${idx}`}
          className={`top-confetti-piece animate-top-confetti fixed -top-4 ${pieceClass} shadow-2xs`}
        />
      ))}
    </div>
  );
}

function CelebrationSparkleBurst({ burstKey }: { burstKey: number }) {
  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center z-30 overflow-visible"
    >
      {BURST_PARTICLE_COLORS.map((particleClass, idx) => (
        <span
          key={`confetti-${idx}`}
          className={`review-burst-particle animate-review-burst absolute ${particleClass} shadow-xs`}
        />
      ))}
      {SPARKLE_GLINT_COLORS.map((colorClass, idx) => (
        <svg
          key={`sparkle-${idx}`}
          viewBox="0 0 24 24"
          className={`sparkle-glint animate-sparkle-shimmer absolute w-4 h-4 ${colorClass} drop-shadow-xs`}
          fill="currentColor"
        >
          <path d="M12 1.5 14.3 9.7 22.5 12l-8.2 2.3L12 22.5l-2.3-8.2L1.5 12l8.2-2.3L12 1.5Z" />
        </svg>
      ))}
    </div>
  );
}

function copyTextReliably(text: string, restoreFocusTo?: HTMLElement | null): boolean {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      // Synchronous textarea fallback executes immediately below
    });
  }

  if (typeof document === 'undefined') return false;
  let textarea: HTMLTextAreaElement | null = null;
  try {
    textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '-9999px';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.select();
    textarea.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    return ok;
  } catch {
    return false;
  } finally {
    if (textarea && textarea.parentNode) {
      textarea.parentNode.removeChild(textarea);
    }
    if (restoreFocusTo && typeof restoreFocusTo.focus === 'function') {
      restoreFocusTo.focus({ preventScroll: true });
    }
  }
}

export function ReviewPage() {
  const [language, setLanguage] = useState<ReviewLanguage>('en');
  const [style, setStyle] = useState<ReviewStyle>('standard');
  const [selectedChipIds, setSelectedChipIds] = useState<string[]>([]);
  const [variationIndex, setVariationIndex] = useState(0);
  const [reviewText, setReviewText] = useState<string>(
    () =>
      generateReviewDraft({
        selectedChipIds: [],
        language: 'en',
        style: 'standard',
        variationIndex: 0,
      }).text
  );
  const [isEditing, setIsEditing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedRecently, setCopiedRecently] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [logoAnimKey, setLogoAnimKey] = useState(0);
  const [googleBurstKey, setGoogleBurstKey] = useState(0);
  const [justdialBurstKey, setJustdialBurstKey] = useState(0);
  const [copyBurstKey, setCopyBurstKey] = useState(0);
  const [callBurstKey, setCallBurstKey] = useState(0);
  const [whatsappBurstKey, setWhatsappBurstKey] = useState(0);
  const [aiBurstKey, setAiBurstKey] = useState(0);
  const [sideBurstKey, setSideBurstKey] = useState(0);
  const [topConfettiKey, setTopConfettiKey] = useState(0);
  const [justPoppedChipId, setJustPoppedChipId] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const confettiRef = useRef<typeof confettiFn | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);
  const spinTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);
  const topConfettiTimerRef = useRef<number | null>(null);
  const cannonFollowupTimerRef = useRef<number | null>(null);
  const navigationTimerRef = useRef<number | null>(null);
  const chipPopTimerRef = useRef<number | null>(null);
  const userTouchedRef = useRef(false);

  // Pick a fresh randomized review on every page load / phone scan after hydration
  // and preload canvas-confetti cleanly on client only (SSR-safe)
  useEffect(() => {
    import('canvas-confetti')
      .then((mod) => {
        confettiRef.current = mod.default;
      })
      .catch(() => {
        // Fallback DOM confetti remains active if dynamic import fails
      });

    if (userTouchedRef.current) return;
    const freshSeed = getFreshSessionVariationSeed();
    const initialDraft = generateReviewDraft({
      selectedChipIds: [],
      language: 'en',
      style: 'standard',
      variationIndex: freshSeed,
    });
    setVariationIndex(initialDraft.nextIndex);
    setReviewText(initialDraft.text);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current);
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
      if (topConfettiTimerRef.current) window.clearTimeout(topConfettiTimerRef.current);
      if (cannonFollowupTimerRef.current) window.clearTimeout(cannonFollowupTimerRef.current);
      if (navigationTimerRef.current) window.clearTimeout(navigationTimerRef.current);
      if (chipPopTimerRef.current) window.clearTimeout(chipPopTimerRef.current);
    };
  }, []);

  const t = REVIEW_UI_COPY[language];
  const cleanReviewText = stripTrailingStars(reviewText);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  };

  const fireSideCannonConfetti = () => {
    const colors = ['#F59E0B', '#FDE047', '#1C6ED5', '#137A39', '#FF6D00', '#FFFFFF'];
    const launch = (fn: typeof confettiFn) => {
      fn({
        particleCount: 48,
        angle: 60,
        spread: 58,
        startVelocity: 52,
        origin: { x: 0.06, y: 0.72 },
        ticks: 180,
        zIndex: 9999,
        disableForReducedMotion: true,
        colors,
      });
      fn({
        particleCount: 48,
        angle: 120,
        spread: 58,
        startVelocity: 52,
        origin: { x: 0.94, y: 0.72 },
        ticks: 180,
        zIndex: 9999,
        disableForReducedMotion: true,
        colors,
      });

      if (cannonFollowupTimerRef.current) window.clearTimeout(cannonFollowupTimerRef.current);
      cannonFollowupTimerRef.current = window.setTimeout(() => {
        fn({
          particleCount: 28,
          angle: 72,
          spread: 66,
          startVelocity: 44,
          origin: { x: 0.14, y: 0.78 },
          ticks: 160,
          zIndex: 9999,
          disableForReducedMotion: true,
          colors,
        });
        fn({
          particleCount: 28,
          angle: 108,
          spread: 66,
          startVelocity: 44,
          origin: { x: 0.86, y: 0.78 },
          ticks: 160,
          zIndex: 9999,
          disableForReducedMotion: true,
          colors,
        });
      }, 170);
    };

    if (confettiRef.current) {
      launch(confettiRef.current);
    } else {
      import('canvas-confetti')
        .then((mod) => {
          confettiRef.current = mod.default;
          launch(mod.default);
        })
        .catch(() => {});
    }
  };

  const triggerCelebration = (
    platform: 'google' | 'justdial' | 'copy' | 'call' | 'whatsapp' | 'ai'
  ) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    fireSideCannonConfetti();

    const nextStamp = Date.now();
    setTopConfettiKey(nextStamp);
    setSideBurstKey(nextStamp);
    if (topConfettiTimerRef.current) window.clearTimeout(topConfettiTimerRef.current);
    topConfettiTimerRef.current = window.setTimeout(() => {
      setTopConfettiKey(0);
    }, 1900);

    setGoogleBurstKey(platform === 'google' ? nextStamp : 0);
    setJustdialBurstKey(platform === 'justdial' ? nextStamp : 0);
    setCopyBurstKey(platform === 'copy' ? nextStamp : 0);
    setCallBurstKey(platform === 'call' ? nextStamp : 0);
    setWhatsappBurstKey(platform === 'whatsapp' ? nextStamp : 0);
    setAiBurstKey(platform === 'ai' ? nextStamp : 0);

    if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = window.setTimeout(() => {
      setGoogleBurstKey(0);
      setJustdialBurstKey(0);
      setCopyBurstKey(0);
      setCallBurstKey(0);
      setWhatsappBurstKey(0);
      setAiBurstKey(0);
      setSideBurstKey(0);
    }, 1500);
  };

  const isSafeExternalOrTelUrl = (rawUrl: string): boolean => {
    try {
      const parsed = new URL(rawUrl);
      return parsed.protocol === 'https:' || parsed.protocol === 'tel:';
    } catch {
      return false;
    }
  };

  const scheduleDelayedNavigation = (
    e: MouseEvent<HTMLAnchorElement>,
    url: string,
    openInNewTab: boolean
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    if (!isSafeExternalOrTelUrl(url)) {
      e.preventDefault();
      return;
    }
    e.preventDefault();

    if (navigationTimerRef.current) {
      window.clearTimeout(navigationTimerRef.current);
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delayMs = reducedMotion ? 0 : 950;

    navigationTimerRef.current = window.setTimeout(() => {
      if (openInNewTab) {
        // Passing 'noopener'/'noreferrer' in windowFeatures forces window.open() to return null
        // even when a tab opens, which previously triggered current-frame fallback navigation.
        const opened = window.open(url, '_blank');
        if (opened && !opened.closed && typeof opened.closed !== 'undefined') {
          try {
            opened.opener = null;
          } catch {
            // Ignore cross-origin opener assignment restriction
          }
          return;
        }

        // Only fall back to navigating window.location when running at top level
        // (never load external sites like Google/Justdial/WhatsApp/ChatGPT inside an iframe).
        let isInIframe = false;
        try {
          isInIframe = window.self !== window.top;
        } catch {
          isInIframe = true;
        }

        if (!isInIframe) {
          window.location.href = url;
        } else {
          const topAnchor = document.createElement('a');
          topAnchor.href = url;
          topAnchor.target = '_top';
          topAnchor.rel = 'noopener noreferrer';
          topAnchor.style.display = 'none';
          document.body.appendChild(topAnchor);
          topAnchor.click();
          document.body.removeChild(topAnchor);
        }
      } else {
        window.location.href = url;
      }
    }, delayMs);
  };

  const applyGeneratedDraft = (
    nextChipIds: string[],
    nextLang: ReviewLanguage,
    nextStyle: ReviewStyle,
    nextVarIdx: number,
    avoid?: string
  ) => {
    userTouchedRef.current = true;
    const result = generateReviewDraft({
      selectedChipIds: nextChipIds,
      language: nextLang,
      style: nextStyle,
      variationIndex: nextVarIdx,
      avoidText: avoid,
    });
    setReviewText(result.text);
    setVariationIndex(result.nextIndex);
  };

  const handleLanguageChange = (nextLang: ReviewLanguage) => {
    if (nextLang === language) return;
    setLanguage(nextLang);
    applyGeneratedDraft(selectedChipIds, nextLang, style, variationIndex);
  };

  const handleChipToggle = (chipId: string) => {
    const nextChipIds = selectedChipIds.includes(chipId)
      ? selectedChipIds.filter((id) => id !== chipId)
      : [...selectedChipIds, chipId];
    setSelectedChipIds(nextChipIds);
    setJustPoppedChipId(chipId);
    if (chipPopTimerRef.current) window.clearTimeout(chipPopTimerRef.current);
    chipPopTimerRef.current = window.setTimeout(() => {
      setJustPoppedChipId(null);
    }, 320);
    const nextVar = variationIndex + 1;
    applyGeneratedDraft(nextChipIds, language, style, nextVar, cleanReviewText);
  };

  const handleClearChips = () => {
    setSelectedChipIds([]);
    const nextVar = variationIndex + 1;
    applyGeneratedDraft([], language, style, nextVar, cleanReviewText);
  };

  const handleStyleChange = (nextStyle: ReviewStyle) => {
    setStyle(nextStyle);
    const nextVar = nextStyle === style ? variationIndex + 1 : variationIndex;
    applyGeneratedDraft(selectedChipIds, language, nextStyle, nextVar, cleanReviewText);
  };

  const handleRefresh = () => {
    setIsSpinning(true);
    if (spinTimerRef.current) window.clearTimeout(spinTimerRef.current);
    spinTimerRef.current = window.setTimeout(() => setIsSpinning(false), 320);

    setIsEditing(false);
    const nextVar = variationIndex + 1;
    applyGeneratedDraft(selectedChipIds, language, style, nextVar, cleanReviewText);
  };

  const enterEditMode = () => {
    userTouchedRef.current = true;
    setIsEditing(true);
    window.requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (el) {
        el.focus();
        const len = el.value.length;
        el.setSelectionRange(len, len);
      }
    });
  };

  const handleManualCopy = () => {
    if (!cleanReviewText) return;
    copyTextReliably(cleanReviewText);
    setCopiedRecently(true);
    triggerCelebration('copy');
    showToast(t.toastCopy);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedRecently(false), 2200);
  };

  const handleGoogleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (cleanReviewText) {
      copyTextReliably(cleanReviewText, e.currentTarget);
    }
    triggerCelebration('google');
    showToast(t.toastGoogle);
    scheduleDelayedNavigation(e, GOOGLE_REVIEW_URL, true);
  };

  const handleJustdialClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (cleanReviewText) {
      copyTextReliably(cleanReviewText, e.currentTarget);
    }
    triggerCelebration('justdial');
    showToast(t.toastJustdial);
    scheduleDelayedNavigation(e, JUSTDIAL_REVIEW_URL, true);
  };

  const handleCallClick = (e: MouseEvent<HTMLAnchorElement>) => {
    triggerCelebration('call');
    scheduleDelayedNavigation(e, BUSINESS_PHONE_TEL, false);
  };

  const handleWhatsAppClick = (e: MouseEvent<HTMLAnchorElement>) => {
    triggerCelebration('whatsapp');
    scheduleDelayedNavigation(e, REVIEW_PAGE_WHATSAPP_LINK, true);
  };

  const handleAiChatClick = (e: MouseEvent<HTMLAnchorElement>) => {
    triggerCelebration('ai');
    scheduleDelayedNavigation(e, CHATGPT_ASSISTANT_URL, true);
  };

  return (
    <div className="bg-[#EBF2E7] text-[#111827] overflow-x-hidden">
      {topConfettiKey > 0 && <TopConfettiShower showerKey={topConfettiKey} />}
      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white/95 border-b border-black/[0.06] py-2 sm:py-2.5 px-3.5 sm:px-8 lg:px-14"
      >
        <ol className="max-w-[1320px] mx-auto flex flex-wrap items-center gap-1.5 text-[12px] sm:text-[12.5px] text-[#475569]">
          <li>
            <AppLink
              href="/"
              className="inline-flex items-center gap-1 hover:text-[#002B5C] font-medium transition-colors"
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Home</span>
            </AppLink>
          </li>
          <li aria-hidden="true">
            <ChevronRight className="w-3.5 h-3.5 text-[#94A3B8]" />
          </li>
          <li>
            <AppLink
              href="/review"
              aria-current="page"
              className="font-semibold text-[#002B5C] hover:underline transition-colors"
            >
              {t.breadcrumbCurrent}
            </AppLink>
          </li>
        </ol>
      </nav>

      {/* Centered Compact Mobile-Style Card */}
      <section className="py-4 sm:py-10 px-3 sm:px-6">
        <div
          lang={language === 'hi' ? 'hi' : 'en'}
          className="relative max-w-[500px] w-full mx-auto bg-white rounded-[22px] sm:rounded-[26px] p-3.5 sm:p-6 shadow-[0_18px_42px_rgba(0,43,92,0.12)] border border-[#8EA388]/45 space-y-4 sm:space-y-5"
        >
          {/* Side Celebration Confetti & Sparkle Overlay (Triggered on Review Action Clicks) */}
          {sideBurstKey > 0 && (
            <>
              <div
                key={`left-${sideBurstKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute left-2 bottom-28 z-30"
              >
                {SIDE_BURST_COLORS.map((colorClass, idx) => (
                  <span
                    key={idx}
                    className={`side-burst-left animate-review-burst absolute ${colorClass} shadow-xs`}
                  />
                ))}
              </div>
              <div
                key={`right-${sideBurstKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-28 z-30"
              >
                {SIDE_BURST_COLORS.map((colorClass, idx) => (
                  <span
                    key={idx}
                    className={`side-burst-right animate-review-burst absolute ${colorClass} shadow-xs`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Top Transparent 3D Existing Logo Flanked by Metallic Gold Lines + Language Toggle */}
          <div className="bg-gradient-to-b from-[#EDF4EA] via-[#F4F8F2] to-[#EBF2E7] border border-[#8EA388]/45 rounded-[18px] sm:rounded-[20px] px-3 py-4 sm:px-4 sm:py-5 flex flex-col items-center text-center">
            <div className="w-full flex items-center justify-center gap-2.5 sm:gap-3.5 px-0.5 sm:px-2">
              {/* Left Flanking Metallic Gold Line */}
              <div
                aria-hidden="true"
                className="relative flex-1 min-w-[20px] flex items-center"
              >
                <div className="relative overflow-hidden w-full h-[1.5px] rounded-full bg-gradient-to-r from-transparent via-[#D97706] to-[#FDE68A] shadow-[0_0_8px_rgba(217,119,6,0.3)]">
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.5s_ease-in-out_infinite]" />
                </div>
                <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-[#FEF08A] via-[#D97706] to-[#B45309] shrink-0 shadow-[0_0_6px_rgba(217,119,6,0.45)]" />
              </div>

              <button
                type="button"
                onClick={() => setLogoAnimKey((prev) => prev + 1)}
                aria-label="FIXIT PLUMBER logo"
                className="group relative shrink-0 inline-flex flex-col items-center justify-center px-1.5 py-1 rounded-xl cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#065F96]"
              >
                <span
                  key={logoAnimKey}
                  className="relative inline-flex items-center justify-center animate-logo-3d"
                >
                  <OptimizedImage
                    src="/images/logo.png"
                    alt="FIXIT PLUMBER logo"
                    width={240}
                    height={80}
                    loading="eager"
                    webpSrcSet="/images/logo-288.webp 288w, /images/logo.webp 528w"
                    sizes="(max-width: 639px) 144px, 192px"
                    className="h-12 sm:h-16 w-auto object-contain animate-logo-3d-hover drop-shadow-[0_10px_14px_rgba(0,43,92,0.22)] drop-shadow-[0_2px_3px_rgba(0,43,92,0.16)]"
                  />
                </span>
                <span
                  aria-hidden="true"
                  className="mt-1 sm:mt-1.5 w-32 sm:w-44 h-2 sm:h-2.5 rounded-full bg-[#002B5C]/15 blur-[4px] animate-logo-shadow"
                />
              </button>

              {/* Right Flanking Metallic Gold Line */}
              <div
                aria-hidden="true"
                className="relative flex-1 min-w-[20px] flex items-center"
              >
                <span className="w-1.5 h-1.5 rotate-45 bg-gradient-to-br from-[#FEF08A] via-[#D97706] to-[#B45309] shrink-0 shadow-[0_0_6px_rgba(217,119,6,0.45)]" />
                <div className="relative overflow-hidden w-full h-[1.5px] rounded-full bg-gradient-to-l from-transparent via-[#D97706] to-[#FDE68A] shadow-[0_0_8px_rgba(217,119,6,0.3)]">
                  <span className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/75 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.5s_ease-in-out_infinite]" />
                </div>
              </div>
            </div>

            <h1 className="mt-2.5 sm:mt-3 text-[22px] sm:text-[26px] font-extrabold text-[#002B5C] leading-tight tracking-tight [text-wrap:balance]">
              {t.heading}
            </h1>
            <p className="mt-1 sm:mt-1.5 text-[13.5px] sm:text-[14px] font-[450] text-[#283F57] leading-[1.5] max-w-[390px]">
              {t.subtitle}
            </p>

            {/* ENGLISH / हिंदी (HINDI) Toggle */}
            <div
              role="group"
              aria-label="Language switch"
              className="mt-3.5 sm:mt-4 inline-flex items-center bg-white border border-[#8EA388] rounded-full p-1 shadow-xs"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                aria-pressed={language === 'en'}
                className={`px-3.5 sm:px-4 py-1.5 min-h-[38px] rounded-full text-[12px] font-semibold transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.95] touch-manipulation select-none cursor-pointer whitespace-nowrap ${
                  language === 'en'
                    ? 'bg-[#002B5C] text-white shadow-[0_3px_10px_rgba(0,43,92,0.22)] ring-1 ring-[#F59E0B]/40'
                    : 'text-[#1F2937] hover:text-[#002B5C] hover:bg-[#F3F7F0]'
                }`}
              >
                ENGLISH
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('hi')}
                aria-pressed={language === 'hi'}
                className={`px-3.5 sm:px-4 py-1.5 min-h-[38px] rounded-full text-[12px] font-semibold transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.95] touch-manipulation select-none cursor-pointer whitespace-nowrap ${
                  language === 'hi'
                    ? 'bg-[#002B5C] text-white shadow-[0_3px_10px_rgba(0,43,92,0.22)] ring-1 ring-[#F59E0B]/40'
                    : 'text-[#1F2937] hover:text-[#002B5C] hover:bg-[#F3F7F0]'
                }`}
              >
                हिंदी (HINDI)
              </button>
            </div>
          </div>

          {/* 2-Column Side-by-Side Box Grid (All 10 Options with Spring, Glow & Shimmer Animations) */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2 sm:mb-2.5">
              <h2 className="text-[14px] sm:text-[15px] font-bold text-[#002B5C] tracking-tight">
                {t.step1Label}
              </h2>
              {selectedChipIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearChips}
                  className="text-[12px] font-semibold text-[#135CB8] hover:text-[#002B5C] underline underline-offset-4 py-1 px-1.5 rounded-md active:scale-95 transition-all touch-manipulation cursor-pointer"
                >
                  {t.clearSelection}
                </button>
              )}
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
              {REVIEW_CHIPS.map((chip) => {
                const active = selectedChipIds.includes(chip.id);
                const isJustPopped = justPoppedChipId === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => handleChipToggle(chip.id)}
                    aria-pressed={active}
                    className={`group relative overflow-hidden w-full rounded-[12px] px-2.5 sm:px-3 py-2 sm:py-2.5 min-h-[46px] sm:min-h-[48px] text-left text-[12px] sm:text-[12.5px] font-semibold leading-snug border flex items-center gap-1.5 sm:gap-2 transition-all duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-[1.5px] active:scale-[0.96] touch-manipulation select-none cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#002B5C] via-[#063E7A] to-[#002B5C] text-white border-[#D97706]/80 shadow-[0_5px_14px_rgba(0,43,92,0.22)] ring-1 ring-[#F59E0B]/45'
                        : 'bg-[#F1F5EE] text-[#0F2306] border-[#96A292]/80 hover:bg-[#E4EDE0] hover:border-[#002B5C]/35 hover:shadow-xs'
                    } ${isJustPopped ? 'motion-safe:scale-[1.03] ring-2 ring-[#F59E0B]/65' : ''}`}
                  >
                    {active && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.2s_ease-in-out_infinite]"
                      />
                    )}
                    <span
                      className={`relative w-4 h-4 rounded-full flex items-center justify-center shrink-0 border transition-all duration-250 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        active
                          ? 'bg-white text-[#002B5C] border-white scale-105 shadow-[0_0_0_2px_rgba(245,158,11,0.3)]'
                          : 'bg-white border-[#8EA388] group-hover:border-[#002B5C]/50 group-hover:scale-105'
                      }`}
                      aria-hidden="true"
                    >
                      <Check
                        className={`w-2.5 h-2.5 stroke-[3] transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                          active ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                        }`}
                      />
                    </span>
                    <span className="relative min-w-0 break-words">
                      {language === 'hi' ? chip.labelHi : chip.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Style Options + Circular Refresh + Chat/Review Box (with ★★★★★ right at end of message) */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-2 sm:mb-2.5">
              <h2 className="text-[14px] sm:text-[15px] font-bold text-[#002B5C] tracking-tight">
                {t.step2Label}
              </h2>

              <button
                type="button"
                onClick={handleRefresh}
                aria-label={t.refreshAria}
                title={t.refreshTitle}
                className="w-10 h-10 rounded-full bg-[#002B5C] hover:bg-[#135CB8] text-white inline-flex items-center justify-center shadow-xs transition-all duration-200 hover:scale-105 active:scale-95 touch-manipulation cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#065F96]"
              >
                <RefreshCw
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isSpinning ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* 3 Style Options */}
            <div
              role="group"
              aria-label={t.styleLabel}
              className="grid grid-cols-3 gap-1 bg-[#E8EFE4] p-1 rounded-[12px] border border-[#8EA388]/55 mb-2.5 sm:mb-3"
            >
              {(['standard', 'short', 'detailed'] as ReviewStyle[]).map((styleKey) => {
                const isSelected = style === styleKey;
                return (
                  <button
                    key={styleKey}
                    type="button"
                    onClick={() => handleStyleChange(styleKey)}
                    aria-pressed={isSelected}
                    className={`px-1.5 sm:px-2 py-2 min-h-[40px] rounded-[9px] text-[12px] font-semibold transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] active:scale-[0.96] touch-manipulation select-none cursor-pointer text-center leading-tight ${
                      isSelected
                        ? 'bg-white text-[#002B5C] shadow-[0_2px_8px_rgba(0,43,92,0.12)] ring-1 ring-[#D97706]/35'
                        : 'text-[#1E354D] hover:text-[#002B5C] hover:bg-white/45'
                    }`}
                  >
                    {t.styles[styleKey]}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#EEF3EB] border border-[#8EA388] rounded-[14px] sm:rounded-[16px] p-3 sm:p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label
                  id="review-draft-label"
                  htmlFor={isEditing ? 'review-draft-textarea' : undefined}
                  className="text-[12px] font-semibold text-[#1F2937]"
                >
                  {t.textareaLabel}
                </label>
                <span className="text-[12px] text-[#334155] font-medium tabular-nums">
                  {cleanReviewText.length} {t.charSuffix}
                </span>
              </div>

              {isEditing ? (
                <textarea
                  ref={textareaRef}
                  id="review-draft-textarea"
                  name="reviewDraft"
                  rows={4}
                  maxLength={2000}
                  value={reviewText}
                  onChange={(e) => {
                    userTouchedRef.current = true;
                    setReviewText(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                      setIsEditing(false);
                    }
                  }}
                  placeholder={t.textareaPlaceholder}
                  className="w-full min-h-[104px] sm:min-h-[112px] p-2.5 sm:p-3 rounded-[10px] bg-white border border-[#065F96] ring-2 ring-[#065F96]/25 text-[14px] sm:text-[14.5px] font-[450] text-[#111827] leading-[1.6] placeholder:text-[#525B66] focus:outline-none resize-y"
                />
              ) : (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={enterEditMode}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      enterEditMode();
                    }
                  }}
                  aria-label={`${t.textareaLabel}: ${t.editBtn}`}
                  className="w-full min-h-[104px] sm:min-h-[112px] p-2.5 sm:p-3 rounded-[10px] bg-white border border-[#64748B] text-[14px] sm:text-[14.5px] font-[450] text-[#111827] leading-[1.6] cursor-text hover:border-[#065F96] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#065F96]"
                >
                  {cleanReviewText ? (
                    <p className="whitespace-pre-wrap break-words">
                      <span>{cleanReviewText}</span>{' '}
                      <span
                        className="inline-flex items-center text-[#D97706] font-bold tracking-[0.06em] whitespace-nowrap align-baseline select-none"
                        aria-label="5 out of 5 stars"
                      >
                        ★★★★★
                      </span>
                    </p>
                  ) : (
                    <p className="text-[#525B66]">{t.textareaPlaceholder}</p>
                  )}
                </div>
              )}

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative overflow-visible">
                    {copyBurstKey > 0 && <CelebrationSparkleBurst burstKey={copyBurstKey} />}
                    <div className="relative z-10 rounded-full p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_2px_10px_rgba(217,119,6,0.22)]">
                      <button
                        type="button"
                        onClick={handleManualCopy}
                        disabled={!cleanReviewText}
                        className="relative overflow-hidden w-full bg-white text-[#111827] hover:bg-neutral-50 disabled:opacity-50 rounded-full px-4 py-2 min-h-[38px] text-[12.5px] font-semibold inline-flex items-center gap-1.5 transition-all active:scale-[0.97] touch-manipulation cursor-pointer whitespace-nowrap"
                      >
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F59E0B]/20 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.6s_ease-in-out_infinite]"
                        />
                        {copiedRecently ? (
                          <Check className="relative w-3.5 h-3.5 text-[#137A39]" aria-hidden="true" />
                        ) : (
                          <Copy className="relative w-3.5 h-3.5 text-[#002B5C]" aria-hidden="true" />
                        )}
                        <span className="relative">{copiedRecently ? t.copiedBtn : t.copyBtn}</span>
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={isEditing ? () => setIsEditing(false) : enterEditMode}
                    className="bg-white border border-[#8EA388] text-[#002B5C] hover:bg-[#F7FAF5] rounded-full px-3.5 py-2 min-h-[40px] text-[12px] font-semibold inline-flex items-center gap-1.5 transition-all active:scale-[0.97] touch-manipulation cursor-pointer whitespace-nowrap"
                  >
                    {isEditing ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#137A39]" aria-hidden="true" />
                        <span>{t.doneEditBtn}</span>
                      </>
                    ) : (
                      <>
                        <Pencil className="w-3.5 h-3.5 text-[#002B5C]" aria-hidden="true" />
                        <span>{t.editBtn}</span>
                      </>
                    )}
                  </button>
                </div>

                <div
                  role="status"
                  aria-live="polite"
                  aria-atomic="true"
                  className={
                    toastMessage
                      ? 'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0F2306] text-white text-[12px] font-semibold shadow-xs'
                      : 'sr-only'
                  }
                >
                  {toastMessage ? (
                    <>
                      <Check className="w-3 h-3 text-[#8EB279] shrink-0" aria-hidden="true" />
                      <span>{toastMessage}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>
          </div>

          {/* Google Review & Justdial Review Buttons (Metallic Gold Borders + Celebration Burst) */}
          <div>
            <p className="text-[12px] text-[#334155] text-center mb-2.5">{t.step3Hint}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="relative overflow-visible">
                {googleBurstKey > 0 && <CelebrationSparkleBurst burstKey={googleBurstKey} />}

                <div className="relative z-10 rounded-[13.5px] p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_3px_14px_rgba(217,119,6,0.28)]">
                  <a
                    href={GOOGLE_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleGoogleClick}
                    className="relative overflow-hidden w-full bg-[#002B5C] hover:bg-[#065F96] text-white rounded-[12px] px-3.5 sm:px-4 py-2.5 sm:py-3 min-h-[48px] text-[13.5px] sm:text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] touch-manipulation cursor-pointer whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.4s_ease-in-out_infinite]"
                    />
                    {googleBurstKey > 0 && (
                      <span
                        key={`shimmer-${googleBurstKey}`}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-button-shimmer"
                      />
                    )}
                    <span className="relative w-5 h-5 rounded-full bg-white inline-flex items-center justify-center shrink-0">
                      <GoogleLogoIcon className="w-3.5 h-3.5" />
                    </span>
                    <span className="relative">{t.googleBtn}</span>
                    <ExternalLink className="relative w-3.5 h-3.5 opacity-85 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="relative overflow-visible">
                {justdialBurstKey > 0 && <CelebrationSparkleBurst burstKey={justdialBurstKey} />}

                <div className="relative z-10 rounded-[13.5px] p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_3px_14px_rgba(217,119,6,0.26)]">
                  <a
                    href={JUSTDIAL_REVIEW_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleJustdialClick}
                    className="relative overflow-hidden w-full bg-[#F8FBF6] hover:bg-[#E7F0E2] text-[#002B5C] rounded-[12px] px-3.5 sm:px-4 py-2.5 sm:py-3 min-h-[48px] text-[13.5px] sm:text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] touch-manipulation cursor-pointer whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F59E0B]/20 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.8s_ease-in-out_infinite]"
                    />
                    {justdialBurstKey > 0 && (
                      <span
                        key={`shimmer-jd-${justdialBurstKey}`}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F59E0B]/35 to-transparent animate-button-shimmer"
                      />
                    )}
                    <JustdialLogoIcon className="relative w-5 h-5 shrink-0" />
                    <span className="relative">{t.justdialBtn}</span>
                    <ExternalLink className="relative w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Direct Call, WhatsApp & AI Chat Action Buttons with Metallic Gold Borders & Live Motions */}
          <div className="border-t border-black/[0.08] pt-3.5 sm:pt-4">
            <p className="text-[12px] font-semibold tracking-[0.08em] uppercase text-[#334155] text-center mb-2.5 sm:mb-3">
              {t.supportHeading}
            </p>
            <div className="grid grid-cols-1 min-[460px]:grid-cols-3 gap-2.5">
              {/* Call Button with Incoming-Call Pulse Wave + Phone Ring */}
              <div className="relative overflow-visible">
                {callBurstKey > 0 && <CelebrationSparkleBurst burstKey={callBurstKey} />}
                <div className="relative z-10 rounded-[13.5px] p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_2px_12px_rgba(217,119,6,0.24)]">
                  <a
                    href={BUSINESS_PHONE_TEL}
                    onClick={handleCallClick}
                    className="relative overflow-hidden w-full bg-[#EEF4EC] hover:bg-[#DCE7D7] text-[#002B5C] rounded-[12px] px-3 sm:px-2.5 py-2.5 min-h-[48px] inline-flex items-center justify-center gap-2 transition-all active:scale-[0.98] touch-manipulation cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#F59E0B]/18 to-transparent motion-safe:[animation:buttonCelebrationShimmer_5.1s_ease-in-out_infinite]"
                    />
                    <span className="relative inline-flex items-center justify-center w-6 h-6 shrink-0">
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 rounded-full bg-[#0877B9]/25 animate-call-wave"
                      />
                      <Phone className="relative w-4 h-4 text-[#002B5C] animate-call-ring" aria-hidden="true" />
                    </span>
                    <span className="relative flex flex-col text-left leading-tight">
                      <span className="text-[12px] font-bold uppercase tracking-wide">
                        {t.callLabel}
                      </span>
                      <span className="text-[12.5px] font-extrabold tabular-nums">
                        {BUSINESS_PHONE_DISPLAY}
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              {/* WhatsApp Button with Message Pulse Bounce */}
              <div className="relative overflow-visible">
                {whatsappBurstKey > 0 && <CelebrationSparkleBurst burstKey={whatsappBurstKey} />}
                <div className="relative z-10 rounded-[13.5px] p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_2px_12px_rgba(217,119,6,0.24)]">
                  <a
                    href={REVIEW_PAGE_WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleWhatsAppClick}
                    className="relative overflow-hidden w-full bg-[#137A39] hover:bg-[#0E632D] text-white rounded-[12px] px-3 sm:px-2.5 py-2.5 min-h-[48px] text-[13.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] touch-manipulation cursor-pointer whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/22 to-transparent motion-safe:[animation:buttonCelebrationShimmer_4.7s_ease-in-out_infinite]"
                    />
                    <span className="relative inline-flex items-center justify-center animate-whatsapp-bounce shrink-0">
                      <WhatsAppLogoIcon className="w-4 h-4" />
                    </span>
                    <span className="relative">{t.whatsappLabel}</span>
                  </a>
                </div>
              </div>

              {/* AI Chat Button with Animated Robotic Bot Motion */}
              <div className="relative overflow-visible">
                {aiBurstKey > 0 && <CelebrationSparkleBurst burstKey={aiBurstKey} />}
                <div className="relative z-10 rounded-[13.5px] p-[1.5px] bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#FEF08A] shadow-[0_2px_12px_rgba(217,119,6,0.24)]">
                  <a
                    href={CHATGPT_ASSISTANT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleAiChatClick}
                    className="relative overflow-hidden w-full bg-[#135CB8] hover:bg-[#0E4C9A] text-white rounded-[12px] px-3 sm:px-2.5 py-2.5 min-h-[48px] text-[13.5px] font-bold inline-flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] touch-manipulation cursor-pointer whitespace-nowrap"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/24 to-transparent motion-safe:[animation:buttonCelebrationShimmer_5s_ease-in-out_infinite]"
                    />
                    <AiBotAnimatedIcon className="relative w-5 h-5 shrink-0" />
                    <span className="relative">{t.aiLabel}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Modern Plumbing Tools & Fittings Visual Card */}
          <div className="rounded-[16px] overflow-hidden border border-[#1E293B]/25 bg-[#0F172A] shadow-[0_10px_24px_rgba(0,43,92,0.14)]">
            <img
              src={plumbingFittingsImg}
              alt="Modern precision chrome and brass plumbing tools and fittings"
              width={960}
              height={536}
              loading="lazy"
              decoding="async"
              className="w-full h-[142px] sm:h-[168px] object-cover object-center block"
            />
          </div>

          {/* Refined Luxury Gold-Metallic Divider & Bilingual Signature Tagline */}
          <div className="pt-1 pb-0.5 text-center">
            <div className="relative flex items-center justify-center mb-2.5" aria-hidden="true">
              <div className="w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#D97706]/75 to-transparent" />
              <span className="absolute w-2.5 h-2.5 rotate-45 bg-gradient-to-br from-[#FDE047] via-[#D97706] to-[#92400E] border border-white/80 shadow-xs" />
            </div>
            <p className="text-[12px] font-semibold tracking-[0.06em] text-[#334155]">
              {language === 'hi'
                ? 'शाही भरोसे के साथ • पटना में बेहतरीन प्लंबिंग सेवा'
                : 'Crafted Comfort • Reliable Plumbing Care in Patna'}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
