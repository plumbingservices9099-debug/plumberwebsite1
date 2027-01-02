import { useEffect, useMemo, useRef } from 'react';
import { STATS_CARDS } from '../data/plumbingData';
import { EXPERIENCE_BASELINE_YEARS } from '../utils/experience';
import {
  TrophyStatIcon,
  CustomersStatIcon,
  ToolsStatIcon,
  ClockStatIcon,
} from './Icons';

interface ParsedStat {
  isNumericCountUp: boolean;
  target: number;
  suffix: string;
  rawValue: string;
}

function parseStatValue(value: string): ParsedStat {
  const match = value.match(/^(\d+)(\+?)$/);
  if (!match) {
    return {
      isNumericCountUp: false,
      target: 0,
      suffix: '',
      rawValue: value,
    };
  }
  return {
    isNumericCountUp: true,
    target: Number.parseInt(match[1], 10),
    suffix: match[2] ?? '',
    rawValue: value,
  };
}

const ANIMATION_DURATION_MS = 1850;

interface StatsSectionProps {
  experienceYears?: number;
}

export function StatsSection({
  experienceYears = EXPERIENCE_BASELINE_YEARS,
}: StatsSectionProps) {
  const parsedStats = useMemo(
    () =>
      STATS_CARDS.map((stat) => ({
        ...stat,
        parsed: parseStatValue(
          stat.id === 'experience' ? `${experienceYears}+` : stat.value
        ),
      })),
    [experienceYears]
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const valueRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const parsedStatsRef = useRef(parsedStats);
  const hasAnimatedRef = useRef(false);
  const isAnimatingRef = useRef(false);

  parsedStatsRef.current = parsedStats;

  useEffect(() => {
    if (isAnimatingRef.current) return;
    const expEl = valueRefs.current.experience;
    if (expEl) {
      expEl.textContent = `${experienceYears}+`;
    }
  }, [experienceYears]);

  useEffect(() => {
    const targetEl = containerRef.current;
    if (!targetEl || hasAnimatedRef.current) return;

    let rafId: number | null = null;
    let observer: IntersectionObserver | null = null;
    let isDisposed = false;
    let isCompleted = false;

    const setFinalValues = () => {
      for (const stat of parsedStatsRef.current) {
        if (stat.parsed.isNumericCountUp) {
          const el = valueRefs.current[stat.id];
          if (el) {
            el.textContent = `${stat.parsed.target}${stat.parsed.suffix}`;
          }
        }
      }
    };

    const startAnimation = () => {
      if (isDisposed || hasAnimatedRef.current) return;
      hasAnimatedRef.current = true;

      if (
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        isCompleted = true;
        setFinalValues();
        return;
      }

      isAnimatingRef.current = true;

      for (const stat of parsedStatsRef.current) {
        if (stat.parsed.isNumericCountUp) {
          const el = valueRefs.current[stat.id];
          if (el) {
            el.textContent = `0${stat.parsed.suffix}`;
          }
        }
      }

      const startTime = performance.now();

      const tick = (now: number) => {
        if (isDisposed) return;

        const elapsed = now - startTime;
        const progress = Math.min(elapsed / ANIMATION_DURATION_MS, 1);
        // Ease-out cubic for smooth deceleration
        const eased = 1 - Math.pow(1 - progress, 3);

        for (const stat of parsedStatsRef.current) {
          if (stat.parsed.isNumericCountUp) {
            const el = valueRefs.current[stat.id];
            if (el) {
              el.textContent = `${Math.round(stat.parsed.target * eased)}${stat.parsed.suffix}`;
            }
          }
        }

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          isCompleted = true;
          isAnimatingRef.current = false;
          rafId = null;
          setFinalValues();
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === 'undefined') {
      startAnimation();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              observer?.disconnect();
              observer = null;
              startAnimation();
              break;
            }
          }
        },
        { threshold: 0.2 }
      );
      observer.observe(targetEl);
    }

    return () => {
      isDisposed = true;
      isAnimatingRef.current = false;
      observer?.disconnect();
      observer = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (!isCompleted) {
        hasAnimatedRef.current = false;
        setFinalValues();
      }
    };
  }, []);

  return (
    <section className="bg-[#EBF2E7] pt-4 pb-16 px-5 sm:px-8 lg:px-14">
      <div
        ref={containerRef}
        className="max-w-[1220px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {parsedStats.map((stat) => {
          const initialDisplayValue = stat.parsed.isNumericCountUp
            ? `${stat.parsed.target}${stat.parsed.suffix}`
            : stat.parsed.rawValue;

          return (
            <div
              key={stat.id}
              className="bg-[#C3D2BA] rounded-[16px] py-9 px-6 text-center shadow-[0_6px_18px_rgba(0,0,0,0.09)] border border-black/5"
            >
              <div className="mb-3">
                {stat.id === 'experience' && <TrophyStatIcon />}
                {stat.id === 'customers' && <CustomersStatIcon />}
                {stat.id === 'projects' && <ToolsStatIcon />}
                {stat.id === 'support' && <ClockStatIcon />}
              </div>
              <div
                ref={(el) => {
                  if (stat.parsed.isNumericCountUp) {
                    valueRefs.current[stat.id] = el;
                  }
                }}
                className="text-[32px] font-extrabold text-[#111827] leading-tight tabular-nums"
              >
                {initialDisplayValue}
              </div>
              <div className="mt-1.5 text-[13px] text-[#475569] font-medium">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
