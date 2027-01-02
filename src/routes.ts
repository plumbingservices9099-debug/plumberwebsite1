import {
  BUSINESS_EMAIL,
  BUSINESS_PHONE_TEL,
  BUSINESS_WHATSAPP_URL,
  FAQ_ITEMS,
  GOOGLE_BUSINESS_PROFILE_URL,
  HOME_SERVICE_AREAS,
  PLUMBING_SERVICES,
  SOCIAL_MEDIA_PROFILES,
} from './data/plumbingData';
import { NEW_CONSTRUCTION_FAQS } from './data/newConstructionFaqs';
import { INSTALLATION_FAQS } from './data/installationFaqs';
import { DRAIN_SEWER_FAQS } from './data/drainSewerFaqs';
import { MAINTENANCE_FAQS } from './data/maintenanceFaqs';
import { EXPERIENCE_BASELINE_YEARS } from './utils/experience';

export type PageRoute =
  | 'home'
  | 'installation-replacement'
  | 'drain-sewer'
  | 'new-construction'
  | 'maintenance-inspection'
  | 'review'
  | 'privacy-policy'
  | 'not-found';

export interface RouteMeta {
  key: PageRoute;
  path: string;
  label: string;
  shortLabel: string;
  title: string;
  description: string;
  ogImage: string;
  ogImageAlt: string;
  ogImageWidth: number;
  ogImageHeight: number;
  robots: string;
  serviceType?: string;
  serviceDescription?: string;
}

export const SITE_NAME = 'FIXIT PLUMBER';

export const ROUTE_REGISTRY: Record<PageRoute, RouteMeta> = {
  home: {
    key: 'home',
    path: '/',
    label: 'Home',
    shortLabel: 'Home',
    title: 'FIXIT PLUMBER – Plumbing Repair & Installation in Patna',
    description:
      'FIXIT PLUMBER provides residential leak repair, pipe fitting, bathroom fittings, drainage, tank and pump services in Patna, Bihar. Call +91 9507611252.',
    ogImage: '/images/hero-bg.jpg',
    ogImageAlt: 'FIXIT PLUMBER residential plumbing services in Patna',
    ogImageWidth: 1800,
    ogImageHeight: 983,
    robots: 'index, follow',
  },
  'installation-replacement': {
    key: 'installation-replacement',
    path: '/installation-replacement',
    label: 'Installation & Replacement',
    shortLabel: 'Installation & Replacement',
    title: 'Installation & Replacement in Patna | FIXIT PLUMBER',
    description:
      'Water pipe installation, pipe leakage repair, geyser, water tank and pump connections in Patna, Bihar by FIXIT PLUMBER. Call +91 9507611252.',
    ogImage: '/images/ir-pipe-installation.jpg',
    ogImageAlt: 'Water pipe installation and replacement in Patna by FIXIT PLUMBER',
    ogImageWidth: 517,
    ogImageHeight: 388,
    robots: 'index, follow',
    serviceType: 'Plumbing Installation & Replacement',
    serviceDescription:
      'Residential water pipe installation and replacement, water heater plumbing connections, sump pump installation, and heat pump water pipe connections in Patna, Bihar.',
  },
  'drain-sewer': {
    key: 'drain-sewer',
    path: '/drain-sewer-services',
    label: 'Drain & Sewer Services',
    shortLabel: 'Drain & Sewer Services',
    title: 'Drain & Sewer Services in Patna | FIXIT PLUMBER',
    description:
      'Drain cleaning, blocked sink and bathroom drainage clearing, drainage installation and sewer line repair in Patna by FIXIT PLUMBER. Call +91 9507611252.',
    ogImage: '/images/ds-drainage-installation.jpg',
    ogImageAlt: 'Drainage system installation and sewer line repair in Patna by FIXIT PLUMBER',
    ogImageWidth: 756,
    ogImageHeight: 567,
    robots: 'index, follow',
    serviceType: 'Drain & Sewer Plumbing Services',
    serviceDescription:
      'Residential drainage system installation, bathroom and kitchen drainage pipelines, and sewer line repair and replacement services in Patna, Bihar.',
  },
  'new-construction': {
    key: 'new-construction',
    path: '/new-construction-remodeling',
    label: 'New Construction & Remodeling',
    shortLabel: 'New Construction & Remodeling',
    title: 'New Construction & Remodeling in Patna | FIXIT PLUMBER',
    description:
      'Complete plumbing for new homes, full home re-piping, and bathroom or kitchen remodeling in Patna, Bihar by FIXIT PLUMBER. Call +91 9507611252.',
    ogImage: '/images/nc-new-construction.jpg',
    ogImageAlt: 'New construction and home remodeling plumbing in Patna by FIXIT PLUMBER',
    ogImageWidth: 474,
    ogImageHeight: 353,
    robots: 'index, follow',
    serviceType: 'New Construction & Remodeling Plumbing',
    serviceDescription:
      'New residential construction plumbing setup, full home water pipeline re-piping, and bathroom and kitchen remodeling plumbing services in Patna, Bihar.',
  },
  'maintenance-inspection': {
    key: 'maintenance-inspection',
    path: '/plumbing-maintenance-inspection',
    label: 'Plumbing Maintenance & Inspection Services',
    shortLabel: 'Plumbing Maintenance & Inspection',
    title: 'Maintenance & Inspection in Patna | FIXIT PLUMBER',
    description:
      'Home plumbing inspection, leakage checks, preventive maintenance, seasonal tank and drain care in Patna by FIXIT PLUMBER. Call +91 9507611252.',
    ogImage: '/images/pm-annual-checkup.jpg',
    ogImageAlt: 'Plumbing maintenance and inspection services in Patna by FIXIT PLUMBER',
    ogImageWidth: 554,
    ogImageHeight: 414,
    robots: 'index, follow',
    serviceType: 'Plumbing Maintenance & Inspection',
    serviceDescription:
      'Residential and commercial plumbing checkups, preventive plumbing maintenance, and seasonal pipe and drainage inspections in Patna, Bihar.',
  },
  review: {
    key: 'review',
    path: '/review',
    label: 'Review',
    shortLabel: 'Review',
    title: 'Share Your Plumbing Review in Patna | FIXIT PLUMBER',
    description:
      'Write and share your customer review for FIXIT PLUMBER in English or Hindi on Google Review or Justdial Review, or contact us directly at +91 9507611252.',
    ogImage: '/images/hero-bg.jpg',
    ogImageAlt: 'FIXIT PLUMBER customer review assistant in Patna',
    ogImageWidth: 1800,
    ogImageHeight: 983,
    robots: 'index, follow',
  },
  'privacy-policy': {
    key: 'privacy-policy',
    path: '/privacy-policy',
    label: 'Privacy Policy',
    shortLabel: 'Privacy Policy',
    title: 'Privacy Policy | FIXIT PLUMBER',
    description:
      'Learn how FIXIT PLUMBER handles contact form details, WhatsApp communication, review drafts, browser session storage, and external links on fixitplumber.in.',
    ogImage: '/images/hero-bg.jpg',
    ogImageAlt: 'FIXIT PLUMBER privacy policy for Patna plumbing services',
    ogImageWidth: 1800,
    ogImageHeight: 983,
    robots: 'index, follow',
  },
  'not-found': {
    key: 'not-found',
    path: '/404',
    label: 'Page Not Found',
    shortLabel: '404',
    title: 'Page Not Found | FIXIT PLUMBER',
    description:
      'The requested page could not be found on FIXIT PLUMBER. Explore our plumbing services in Patna or contact us on +91 9507611252.',
    ogImage: '/images/hero-bg.jpg',
    ogImageAlt: 'FIXIT PLUMBER Patna plumbing services',
    ogImageWidth: 1800,
    ogImageHeight: 983,
    robots: 'noindex, nofollow',
  },
};

export const INDEXABLE_ROUTES: RouteMeta[] = [
  ROUTE_REGISTRY.home,
  ROUTE_REGISTRY['installation-replacement'],
  ROUTE_REGISTRY['drain-sewer'],
  ROUTE_REGISTRY['new-construction'],
  ROUTE_REGISTRY['maintenance-inspection'],
  ROUTE_REGISTRY.review,
  ROUTE_REGISTRY['privacy-policy'],
];

export const LEGACY_HASH_TO_PATH: Record<string, string> = {
  '#/installation-replacement': ROUTE_REGISTRY['installation-replacement'].path,
  '#/drain-sewer-services': ROUTE_REGISTRY['drain-sewer'].path,
  '#/new-construction-remodeling': ROUTE_REGISTRY['new-construction'].path,
  '#/plumbing-maintenance-inspection': ROUTE_REGISTRY['maintenance-inspection'].path,
};

export function normalizePathname(rawPathname: string): string {
  const pathOnly = rawPathname.split('?')[0].split('#')[0];
  let cleaned = pathOnly.replace(/\/index\.html$/i, '/').replace(/^\/+/, '/');
  if (cleaned.length > 1 && cleaned.endsWith('/')) {
    cleaned = cleaned.slice(0, -1);
  }
  return cleaned || '/';
}

export function getRouteByPathname(rawPathname: string): RouteMeta {
  const normalized = normalizePathname(rawPathname);
  const found = INDEXABLE_ROUTES.find((route) => route.path === normalized);
  return found ?? ROUTE_REGISTRY['not-found'];
}

export const DEFAULT_PRODUCTION_SITE_URL = 'https://www.fixitplumber.in';

/**
 * Resolves configured production SITE_URL, explicitly ignoring preview URLs
 * (such as *.run.app) or localhost so preview hosts are never published as canonicals.
 * Falls back to the official production domain https://www.fixitplumber.in.
 */
export function resolveProductionSiteUrl(rawSiteUrl?: string): string {
  if (!rawSiteUrl) return DEFAULT_PRODUCTION_SITE_URL;
  const trimmed = rawSiteUrl.trim().replace(/\/+$/, '');
  if (!trimmed) return DEFAULT_PRODUCTION_SITE_URL;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol !== 'https:' ||
      host.endsWith('.run.app') ||
      host === 'localhost' ||
      host === '127.0.0.1' ||
      trimmed.includes('MY_SITE_URL')
    ) {
      return DEFAULT_PRODUCTION_SITE_URL;
    }
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return DEFAULT_PRODUCTION_SITE_URL;
  }
}

export function buildAbsoluteOrPathUrl(siteUrl: string, path: string): string {
  return siteUrl ? `${siteUrl}${path}` : path;
}

export function buildStructuredDataJson(
  route: RouteMeta,
  siteUrl: string,
  experienceLabel = `${EXPERIENCE_BASELINE_YEARS}+`
): string {
  if (route.key === 'not-found' || route.key === 'privacy-policy') {
    return '';
  }

  const businessId = siteUrl ? `${siteUrl}/#business` : '#business';
  const founderId = siteUrl ? `${siteUrl}/#founder` : '#founder';
  const homeUrl = buildAbsoluteOrPathUrl(siteUrl, '/');
  const pageUrl = buildAbsoluteOrPathUrl(siteUrl, route.path);
  const logoUrl = buildAbsoluteOrPathUrl(siteUrl, '/images/logo.png');
  const businessImageUrl = buildAbsoluteOrPathUrl(siteUrl, ROUTE_REGISTRY.home.ogImage);
  const serviceImageUrl = buildAbsoluteOrPathUrl(siteUrl, route.ogImage);

  const plumberEntity: Record<string, unknown> = {
    '@type': 'Plumber',
    '@id': businessId,
    name: SITE_NAME,
    description:
      `FIXIT PLUMBER is a service-area plumbing business in Patna, Bihar, India led by owner and lead plumber Rishav Kumar with ${experienceLabel} years of practical experience. Providing residential and commercial plumbing repairs, CPVC/UPVC/PVC/GI pipe installation, geyser plumbing connections, drain and sewer services, plumbing maintenance, and 24/7 emergency plumbing support.`,
    url: homeUrl,
    telephone: BUSINESS_PHONE_TEL.replace('tel:', ''),
    email: BUSINESS_EMAIL,
    image: businessImageUrl,
    logo: logoUrl,
    founder: {
      '@type': 'Person',
      '@id': founderId,
      name: 'Rishav Kumar',
      jobTitle: 'Owner & Lead Plumber',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: BUSINESS_PHONE_TEL.replace('tel:', ''),
      email: BUSINESS_EMAIL,
      url: BUSINESS_WHATSAPP_URL,
      areaServed: 'Patna, Bihar, India',
    },
    sameAs: Array.from(
      new Set([
        GOOGLE_BUSINESS_PROFILE_URL,
        ...SOCIAL_MEDIA_PROFILES.map((profile) => profile.url.trim()).filter((url) => {
          try {
            return new URL(url).protocol === 'https:';
          } catch {
            return false;
          }
        }),
      ])
    ),
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    areaServed: HOME_SERVICE_AREAS.map((area) => ({
      '@type': 'Place',
      name: area === 'Patna' ? 'Patna, Bihar, India' : `${area}, Patna, Bihar, India`,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Plumbing Services in Patna',
      itemListElement: PLUMBING_SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.description,
          url: `${homeUrl}#service-${service.id}`,
        },
      })),
    },
    knowsAbout: [
      'Plumbing Repair',
      'Pipe Leakage Repair',
      'CPVC Pipe Installation',
      'UPVC Pipe Installation',
      'PVC Pipe Installation',
      'GI Pipe Installation',
      'Geyser Installation Plumbing Connections',
      'Water Tank and Pump Plumbing Services',
      'Drain and Sewer Services',
      'Plumbing Maintenance and Inspection',
      'New Construction and Remodeling Plumbing',
      '24/7 Emergency Plumbing',
    ],
  };

  const graph: Record<string, unknown>[] = [plumberEntity];

  if (route.key === 'home') {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  } else {
    if (route.key !== 'review') {
      graph.push({
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: route.serviceType ?? route.label,
        serviceType: route.serviceType ?? route.label,
        description: route.serviceDescription ?? route.description,
        image: serviceImageUrl,
        provider: { '@id': businessId },
        areaServed: {
          '@type': 'City',
          name: 'Patna, Bihar, India',
        },
        url: pageUrl,
      });
    }

    const routeFaqs =
      route.key === 'new-construction'
        ? NEW_CONSTRUCTION_FAQS
        : route.key === 'installation-replacement'
          ? INSTALLATION_FAQS
          : route.key === 'drain-sewer'
            ? DRAIN_SEWER_FAQS
            : route.key === 'maintenance-inspection'
              ? MAINTENANCE_FAQS
              : null;

    if (routeFaqs) {
      graph.push({
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: routeFaqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: buildAbsoluteOrPathUrl(siteUrl, '/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.shortLabel,
          item: pageUrl,
        },
      ],
    });
  }

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/</g, '\\u003c');
}
