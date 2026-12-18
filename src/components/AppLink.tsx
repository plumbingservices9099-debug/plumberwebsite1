import {
  AnchorHTMLAttributes,
  FocusEvent,
  MouseEvent,
  ReactNode,
  TouchEvent,
} from 'react';
import { prefetchSubpageForHref } from '../pageLoaders';

export function navigateWithHistory(href: string) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('fixit:navigate', { detail: { href } }));
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  children: ReactNode;
}

export function AppLink({
  href,
  onClick,
  onMouseEnter,
  onFocus,
  onTouchStart,
  children,
  ...rest
}: AppLinkProps) {
  const triggerPrefetch = () => {
    if (rest.target === '_blank') return;
    prefetchSubpageForHref(href);
  };

  const handleMouseEnter = (e: MouseEvent<HTMLAnchorElement>) => {
    onMouseEnter?.(e);
    triggerPrefetch();
  };

  const handleFocus = (e: FocusEvent<HTMLAnchorElement>) => {
    onFocus?.(e);
    triggerPrefetch();
  };

  const handleTouchStart = (e: TouchEvent<HTMLAnchorElement>) => {
    onTouchStart?.(e);
    triggerPrefetch();
  };

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Allow browser defaults for modifier clicks, external links, tel/mailto, or new tabs
    if (
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank' ||
      href.startsWith('http') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:')
    ) {
      return;
    }

    e.preventDefault();
    navigateWithHistory(href);
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onFocus={handleFocus}
      onTouchStart={handleTouchStart}
      {...rest}
    >
      {children}
    </a>
  );
}
