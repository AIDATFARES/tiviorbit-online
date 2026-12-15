'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Orbit-ring mark with a play triangle (same drawing as public/brand/tiviorbit-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="14" fill="#c93650" />
      <ellipse cx="32" cy="32" rx="25" ry="10" transform="rotate(-28 32 32)" fill="none" stroke="#fff" strokeWidth="3.2" opacity="0.92" />
      <circle cx="32" cy="32" r="12" fill="#fff" />
      <path d="M29.5 26.5L38 32l-8.5 5.5z" fill="#c93650" />
      <circle cx="52" cy="20" r="4.6" fill="#35b8a8" stroke="#c93650" strokeWidth="1.6" />
    </svg>
  );
}

/** Tivi Orbit logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Tivi Orbit — home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Tivi</span>
        <span className="mi-logo__sub">Orbit</span>
      </span>
    </Link>
  );
}
