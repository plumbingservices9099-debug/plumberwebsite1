import { useSyncExternalStore } from 'react';

export const EXPERIENCE_BASELINE_YEAR = 2027;
export const EXPERIENCE_BASELINE_MONTH_INDEX = 0; // January (0-indexed)
export const EXPERIENCE_BASELINE_DAY = 2; // January 2
export const EXPERIENCE_BASELINE_YEARS = 13;

/**
 * Calculates years of experience based on the annual January 2 anniversary.
 * Baseline: January 2, 2027 = 13+ years.
 * Before January 2 of a given year, retains the previous year's value.
 * Uses local calendar date (year, month, day) so the value flips at local midnight on Jan 2.
 */
export function calculateExperienceYears(date: Date = new Date()): number {
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();

  const hasPassedAnniversary =
    month > EXPERIENCE_BASELINE_MONTH_INDEX ||
    (month === EXPERIENCE_BASELINE_MONTH_INDEX && day >= EXPERIENCE_BASELINE_DAY);

  const yearsSinceBaseline =
    year - EXPERIENCE_BASELINE_YEAR - (hasPassedAnniversary ? 0 : 1);

  return Math.max(0, EXPERIENCE_BASELINE_YEARS + yearsSinceBaseline);
}

/**
 * Formats years of experience with a trailing plus sign (e.g., "13+").
 */
export function formatExperienceLabel(date: Date = new Date()): string {
  return `${calculateExperienceYears(date)}+`;
}

function getServerExperienceSnapshot(): number {
  return EXPERIENCE_BASELINE_YEARS;
}

function getClientExperienceSnapshot(): number {
  return calculateExperienceYears();
}

function subscribeToDateChanges(onStoreChange: () => void): () => void {
  if (typeof window === 'undefined') {
    return () => {};
  }

  let timeoutId: number | null = null;

  const scheduleNextMidnightCheck = () => {
    if (timeoutId !== null) {
      window.clearTimeout(timeoutId);
    }
    const now = new Date();
    const nextMidnight = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 1,
      0,
      0,
      1,
      0
    );
    const delayMs = Math.max(1000, nextMidnight.getTime() - now.getTime());
    timeoutId = window.setTimeout(() => {
      onStoreChange();
      scheduleNextMidnightCheck();
    }, delayMs);
  };

  const handleVisibilityOrFocus = () => {
    if (document.visibilityState === 'visible') {
      onStoreChange();
    }
  };

  scheduleNextMidnightCheck();
  window.addEventListener('focus', handleVisibilityOrFocus);
  document.addEventListener('visibilitychange', handleVisibilityOrFocus);

  return () => {
    if (timeoutId !== null) {
      window.clearTimeout(timeoutId);
      timeoutId = null;
    }
    window.removeEventListener('focus', handleVisibilityOrFocus);
    document.removeEventListener('visibilitychange', handleVisibilityOrFocus);
  };
}

/**
 * Hydration-safe React 19 hook returning the dynamic years of experience.
 * Uses the baseline snapshot during SSR and initial hydration to prevent
 * hydration mismatches, then syncs immediately to the visitor's live date.
 */
export function useExperienceYears(): number {
  return useSyncExternalStore(
    subscribeToDateChanges,
    getClientExperienceSnapshot,
    getServerExperienceSnapshot
  );
}
