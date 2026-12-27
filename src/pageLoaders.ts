import type { ComponentType } from 'react';
import {
  LEGACY_HASH_TO_PATH,
  PageRoute,
  getRouteByPathname,
  normalizePathname,
} from './routes';

export type SubpageRoute =
  | 'installation-replacement'
  | 'drain-sewer'
  | 'new-construction'
  | 'maintenance-inspection'
  | 'review'
  | 'privacy-policy';

export interface SubpagePropsMap {
  'installation-replacement': {
    onActionClick: (mode: 'call' | 'whatsapp' | 'request') => void;
  };
  'drain-sewer': {
    onActionClick?: (mode: 'call' | 'whatsapp' | 'request') => void;
    onBackHome?: () => void;
  };
  'new-construction': Record<string, never>;
  'maintenance-inspection': {
    onActionClick?: (mode: 'call' | 'whatsapp' | 'request') => void;
  };
  review: Record<string, never>;
  'privacy-policy': Record<string, never>;
}

export type SubpageComponentMap = {
  [K in SubpageRoute]?: ComponentType<SubpagePropsMap[K]>;
};

const SUBPAGE_LOADERS: {
  [K in SubpageRoute]: () => Promise<ComponentType<SubpagePropsMap[K]>>;
} = {
  'installation-replacement': () =>
    import('./pages/InstallationReplacementPage').then(
      (mod) => mod.InstallationReplacementPage
    ),
  'drain-sewer': () =>
    import('./pages/DrainSewerPage').then((mod) => mod.DrainSewerPage),
  'new-construction': () =>
    import('./pages/NewConstructionPage').then(
      (mod) => mod.NewConstructionPage
    ),
  'maintenance-inspection': () =>
    import('./pages/MaintenanceInspectionPage').then(
      (mod) => mod.MaintenanceInspectionPage
    ),
  review: () => import('./pages/ReviewPage').then((mod) => mod.ReviewPage),
  'privacy-policy': () =>
    import('./pages/PrivacyPolicyPage').then((mod) => mod.PrivacyPolicyPage),
};

const loadedSubpages: SubpageComponentMap = {};
const inFlightLoads: {
  [K in SubpageRoute]?: Promise<ComponentType<SubpagePropsMap[K]>>;
} = {};

const CHUNK_RECOVERY_STORAGE_KEY = 'fixit:chunk-recovery';
const CHUNK_RECOVERY_COOLDOWN_MS = 30_000;

export function isSubpageRoute(route: PageRoute): route is SubpageRoute {
  return (
    route === 'installation-replacement' ||
    route === 'drain-sewer' ||
    route === 'new-construction' ||
    route === 'maintenance-inspection' ||
    route === 'review' ||
    route === 'privacy-policy'
  );
}

export function getLoadedSubpage<K extends SubpageRoute>(
  route: K
): ComponentType<SubpagePropsMap[K]> | undefined {
  return loadedSubpages[route];
}

export function getLoadedSubpagesSnapshot(): SubpageComponentMap {
  return { ...loadedSubpages };
}

export function seedLoadedSubpages(pages?: SubpageComponentMap): void {
  if (!pages) return;
  (Object.keys(pages) as SubpageRoute[]).forEach((key) => {
    const component = pages[key];
    if (component) {
      (loadedSubpages as Record<SubpageRoute, unknown>)[key] = component;
    }
  });
}

export function loadSubpage<K extends SubpageRoute>(
  route: K
): Promise<ComponentType<SubpagePropsMap[K]>> {
  const cached = loadedSubpages[route];
  if (cached) {
    return Promise.resolve(cached);
  }

  const existingPromise = inFlightLoads[route];
  if (existingPromise) {
    return existingPromise;
  }

  const loadPromise = SUBPAGE_LOADERS[route]()
    .then((component) => {
      (loadedSubpages as Record<SubpageRoute, unknown>)[route] = component;
      delete inFlightLoads[route];
      return component;
    })
    .catch((err) => {
      delete inFlightLoads[route];
      throw err;
    });

  (inFlightLoads as Record<SubpageRoute, unknown>)[route] = loadPromise;
  return loadPromise;
}

export function resolveSubpageRouteFromHref(rawHref: string): SubpageRoute | null {
  if (!rawHref) return null;
  const trimmed = rawHref.trim();
  const lower = trimmed.toLowerCase();
  if (
    !trimmed ||
    (trimmed.startsWith('#') && !LEGACY_HASH_TO_PATH[trimmed]) ||
    lower.startsWith('http://') ||
    lower.startsWith('https://') ||
    trimmed.startsWith('//') ||
    lower.startsWith('tel:') ||
    lower.startsWith('mailto:') ||
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:')
  ) {
    if (trimmed.startsWith('#') && LEGACY_HASH_TO_PATH[trimmed]) {
      const legacyRoute = getRouteByPathname(LEGACY_HASH_TO_PATH[trimmed]);
      return isSubpageRoute(legacyRoute.key) ? legacyRoute.key : null;
    }
    return null;
  }

  const [pathPart, hashPart] = trimmed.split('#');
  if (hashPart && LEGACY_HASH_TO_PATH[`#${hashPart}`]) {
    const legacyRoute = getRouteByPathname(LEGACY_HASH_TO_PATH[`#${hashPart}`]);
    return isSubpageRoute(legacyRoute.key) ? legacyRoute.key : null;
  }

  const targetRoute = getRouteByPathname(normalizePathname(pathPart || '/'));
  return isSubpageRoute(targetRoute.key) ? targetRoute.key : null;
}

export function prefetchSubpageForHref(rawHref: string): void {
  if (typeof window === 'undefined') return;

  const nav = window.navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return;

  const targetRoute = resolveSubpageRouteFromHref(rawHref);
  if (!targetRoute) return;

  if (loadedSubpages[targetRoute] || inFlightLoads[targetRoute]) {
    return;
  }

  void loadSubpage(targetRoute).catch(() => {
    // Ignore speculative prefetch failures; active navigation will handle retries/recovery.
  });
}

/**
 * Performs a single loop-guarded hard navigation when a dynamic route chunk fails
 * (e.g. stale asset manifest after a new deployment). Prevents infinite reload loops
 * if the user is offline or the chunk remains unreachable.
 */
export function attemptChunkRecoveryReload(targetUrl: string): boolean {
  if (typeof window === 'undefined') return false;

  let normalizedTarget = targetUrl || window.location.href;
  try {
    const resolved = new URL(normalizedTarget, window.location.origin);
    if (resolved.origin !== window.location.origin) {
      normalizedTarget = window.location.href;
    } else {
      normalizedTarget = `${resolved.pathname}${resolved.search}${resolved.hash}`;
    }
  } catch {
    normalizedTarget = window.location.href;
  }
  const now = Date.now();

  try {
    const raw = window.sessionStorage.getItem(CHUNK_RECOVERY_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { url?: string; ts?: number };
      if (
        parsed.url === normalizedTarget &&
        typeof parsed.ts === 'number' &&
        now - parsed.ts < CHUNK_RECOVERY_COOLDOWN_MS
      ) {
        return false;
      }
    }

    window.sessionStorage.setItem(
      CHUNK_RECOVERY_STORAGE_KEY,
      JSON.stringify({ url: normalizedTarget, ts: now })
    );
  } catch {
    // If sessionStorage is blocked, avoid risking an unbounded reload loop.
    return false;
  }

  window.location.assign(normalizedTarget);
  return true;
}
