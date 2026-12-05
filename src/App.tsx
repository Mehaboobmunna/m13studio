/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useId, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  Copy,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';

const BUILD_NUMBER = 8;

type ReleaseFilter = 'all' | 'published' | 'upcoming';

interface ReleaseItem {
  id: string;
  slug?: string;
  title: string;
  status: 'published' | 'upcoming';
  category: string;
  platform: string;
  packageId?: string;
  summary: string;
  highlights: string[];
  overviewHref?: string;
  privacyHref?: string;
}

const RELEASES: ReleaseItem[] = [
  {
    id: 'turbo-tables',
    slug: 'turbotables',
    title: 'Turbo Tables : Speed run',
    status: 'published',
    category: 'Arcade & Mental Math',
    platform: 'Google Play · Android',
    packageId: 'com.m13studio.turbotables.speedrun',
    summary:
      'High-tempo multiplication speed runs engineered for instant responsiveness, crisp visual feedback, and focused daily practice.',
    highlights: ['Zero-lag input loop', 'Lightweight APK', 'Offline ready'],
    overviewHref: 'turbotables/',
    privacyHref: 'turbotables/privacy-policy.html',
  },
  {
    id: 'upcoming-app',
    title: 'Upcoming App',
    status: 'upcoming',
    category: 'Mobile Experience',
    platform: 'Android · In Development',
    summary:
      'Our next lightweight mobile release is currently in prototyping and performance tuning. Designed with the same speed-first discipline.',
    highlights: ['Compact footprint', 'Native responsiveness'],
  },
];

const STUDIO_PRINCIPLES = [
  {
    index: '01.',
    title: 'Instant Launch Architecture',
    description:
      'Every app is trimmed to the essentials so cold starts feel immediate, memory usage stays low, and older Android devices run smoothly.',
  },
  {
    index: '02.',
    title: 'Tactile, Focused Gameplay',
    description:
      'High-contrast interfaces, deliberate touch targets, and tight feedback loops keep attention on the core experience without visual clutter.',
  },
  {
    index: '03.',
    title: 'Transparent Privacy Standards',
    description:
      'Minimal permissions, clear documentation, and dedicated privacy policy pages for every published package on Google Play.',
  },
];

function StudioLogoBadge({ size = 'lg' }: { size?: 'sm' | 'md' | 'lg' }) {
  const uid = useId().replace(/:/g, '');
  const bgId = `m13-bg-${uid}`;
  const cyanId = `m13-cyan-${uid}`;

  const dimensions =
    size === 'lg' ? 'h-16 w-16' : size === 'md' ? 'h-11 w-11' : 'h-9 w-9';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${dimensions}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-[0_4px_14px_rgba(0,240,255,0.16)]"
      >
        <defs>
          <linearGradient id={bgId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1A2642" />
            <stop offset="100%" stopColor="#0B0F17" />
          </linearGradient>
          <linearGradient id={cyanId} x1="30" y1="18" x2="54" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#7DF9FF" />
            <stop offset="100%" stopColor="#00F0FF" />
          </linearGradient>
        </defs>
        {/* Chamfered command-center shield */}
        <path
          d="M12 3H52L61 12V52L52 61H12L3 52V12L12 3Z"
          fill={`url(#${bgId})`}
          stroke="#334155"
          strokeWidth="1.5"
        />
        {/* Cyan corner accents */}
        <path
          d="M45 3H52L61 12V19"
          stroke="#00F0FF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M3 45V52L12 61H19"
          stroke="#00F0FF"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Crisp, high-legibility M13 mark */}
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="Outfit, system-ui, -apple-system, Segoe UI, Arial, sans-serif"
          fontSize="23"
          fontWeight="800"
          letterSpacing="-0.6"
        >
          <tspan fill="#FFFFFF">M</tspan>
          <tspan fill={`url(#${cyanId})`}>13</tspan>
        </text>
        {/* Precision baseline bars */}
        <rect x="16" y="48" width="16" height="2.2" rx="1.1" fill="#334155" />
        <rect x="34" y="48" width="14" height="2.2" rx="1.1" fill="#00F0FF" />
      </svg>
    </span>
  );
}

function TurboTablesEmblem() {
  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#0B0F17]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-12 w-12"
      >
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="12"
          fill="#131B2E"
          stroke="#00F0FF"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M16 22H30M23 15V29"
          stroke="#94A3B8"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M17 41L29 41M17 47L25 47"
          stroke="#475569"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M41 15L32 33H41L36 49L50 28H40L45 15H41Z"
          fill="#00F0FF"
        />
      </svg>
    </div>
  );
}

function GenericAppEmblem({ label }: { label: string }) {
  const monogram = label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00F0FF]/30 bg-[#0B0F17]"
      aria-hidden="true"
    >
      <span className="font-display text-lg font-bold tracking-tight text-[#00F0FF]">
        {monogram || 'M13'}
      </span>
    </div>
  );
}

function UpcomingWireframeEmblem() {
  return (
    <div
      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-dashed border-slate-600/80 bg-[#0B0F17]/70"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-11 w-11"
      >
        <rect
          x="10"
          y="10"
          width="44"
          height="44"
          rx="10"
          stroke="#64748B"
          strokeWidth="1.75"
          strokeDasharray="4 4"
        />
        <path
          d="M32 22V42M22 32H42"
          stroke="#00F0FF"
          strokeOpacity="0.7"
          strokeWidth="2.25"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

function CommandCenterHeroVisual() {
  return (
    <div
      className="relative flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/50 bg-[#131B2E] p-6 sm:p-8"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <defs>
          <pattern
            id="m13-grid"
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 32 0 L 0 0 0 32"
              fill="none"
              stroke="#94A3B8"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </pattern>
          <linearGradient
            id="cyan-beam"
            x1="0"
            y1="0"
            x2="480"
            y2="340"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#00F0FF" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#00F0FF" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#0B0F17" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="480" height="340" rx="12" fill="#0B0F17" />
        <rect width="480" height="340" rx="12" fill="url(#m13-grid)" />
        <rect width="480" height="340" rx="12" fill="url(#cyan-beam)" />

        {/* Architectural coordinate crosshairs */}
        <path d="M32 24V40M24 32H40" stroke="#00F0FF" strokeOpacity="0.45" strokeWidth="1.25" />
        <path d="M448 300V316M440 308H456" stroke="#64748B" strokeOpacity="0.5" strokeWidth="1.25" />

        {/* Precision Mobile Device Frame */}
        <rect
          x="156"
          y="34"
          width="168"
          height="272"
          rx="26"
          fill="#131B2E"
          stroke="#334155"
          strokeWidth="2"
        />
        <rect
          x="166"
          y="46"
          width="148"
          height="248"
          rx="18"
          fill="#0B0F17"
          stroke="#1E293B"
          strokeWidth="1.25"
        />

        {/* Top speaker notch */}
        <rect x="218" y="55" width="44" height="5" rx="2.5" fill="#1E293B" />

        {/* Inside Device: Turbo Tables Speed-Run Interface Wireframe */}
        <rect
          x="180"
          y="74"
          width="120"
          height="46"
          rx="10"
          fill="#131B2E"
          stroke="#00F0FF"
          strokeOpacity="0.45"
          strokeWidth="1.25"
        />
        <text
          x="240"
          y="104"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="JetBrains Mono, monospace"
          fontSize="20"
          fontWeight="600"
        >
          12 × 7 = ?
        </text>

        {/* Speed bar */}
        <rect x="180" y="132" width="120" height="6" rx="3" fill="#1E293B" />
        <rect x="180" y="132" width="86" height="6" rx="3" fill="#00F0FF" />

        {/* 2x2 Tactile Answer Pad */}
        <rect x="180" y="152" width="56" height="44" rx="9" fill="#131B2E" stroke="#334155" strokeWidth="1.25" />
        <text x="208" y="179" textAnchor="middle" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="15">78</text>

        <rect x="244" y="152" width="56" height="44" rx="9" fill="#00F0FF" />
        <text x="272" y="179" textAnchor="middle" fill="#0B0F17" fontFamily="JetBrains Mono, monospace" fontSize="15" fontWeight="700">84</text>

        <rect x="180" y="204" width="56" height="44" rx="9" fill="#131B2E" stroke="#334155" strokeWidth="1.25" />
        <text x="208" y="231" textAnchor="middle" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="15">92</text>

        <rect x="244" y="204" width="56" height="44" rx="9" fill="#131B2E" stroke="#334155" strokeWidth="1.25" />
        <text x="272" y="231" textAnchor="middle" fill="#94A3B8" fontFamily="JetBrains Mono, monospace" fontSize="15">74</text>

        {/* Bottom home indicator */}
        <rect x="214" y="274" width="52" height="4" rx="2" fill="#334155" />

        {/* Left & Right Precision Accent Lines */}
        <path
          d="M52 170H136"
          stroke="#00F0FF"
          strokeOpacity="0.4"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="136" cy="170" r="3.5" fill="#00F0FF" />
        <rect
          x="36"
          y="148"
          width="84"
          height="44"
          rx="8"
          fill="#131B2E"
          stroke="#334155"
          strokeWidth="1.25"
        />
        <text x="78" y="167" textAnchor="middle" fill="#00F0FF" fontFamily="JetBrains Mono, monospace" fontSize="13" fontWeight="600">
          60 FPS
        </text>
        <text x="78" y="182" textAnchor="middle" fill="#94A3B8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5">
          Input Loop
        </text>

        <path
          d="M344 126H428"
          stroke="#334155"
          strokeWidth="1.25"
          strokeDasharray="4 4"
        />
        <circle cx="344" cy="126" r="3.5" fill="#94A3B8" />
        <rect
          x="360"
          y="104"
          width="88"
          height="44"
          rx="8"
          fill="#131B2E"
          stroke="#334155"
          strokeWidth="1.25"
        />
        <text x="404" y="123" textAnchor="middle" fill="#F8FAFC" fontFamily="JetBrains Mono, monospace" fontSize="12" fontWeight="600">
          Android
        </text>
        <text x="404" y="138" textAnchor="middle" fill="#94A3B8" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.5">
          Google Play
        </text>
      </svg>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState<ReleaseFilter>('all');
  const [copiedPackageId, setCopiedPackageId] = useState<string | null>(null);
  const [showNotifyForm, setShowNotifyForm] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyError, setNotifyError] = useState('');
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const visibleReleases = RELEASES.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  const handleCopyPackageId = async (packageId: string) => {
    try {
      await navigator.clipboard.writeText(packageId);
      setCopiedPackageId(packageId);
      window.setTimeout(() => {
        setCopiedPackageId((current) => (current === packageId ? null : current));
      }, 2000);
    } catch {
      setCopiedPackageId(packageId);
      window.setTimeout(() => {
        setCopiedPackageId((current) => (current === packageId ? null : current));
      }, 2000);
    }
  };

  const handleNotifySubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = notifyEmail.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValidEmail) {
      setNotifyError('Please enter a valid email address.');
      return;
    }

    setNotifyError('');
    setNotifySubmitted(true);
    setNotifyEmail('');
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex flex-col">
      {/* Subtle architectural top glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(0,240,255,0.09),transparent_70%)]"
        aria-hidden="true"
      />

      {/* Top Navigation Bar — strict 3-zone contract */}
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#0B0F17]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight text-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
          >
            <StudioLogoBadge size="sm" />
            <span>M13 Studio</span>
          </a>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            <a
              href="#apps"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              Apps
            </a>
            <a
              href="#principles"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              Craft
            </a>
            <a
              href="turbotables/"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              Turbo Tables
            </a>
            <a
              href="turbotables/privacy-policy.html"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              Privacy
            </a>
          </div>

          <div className="flex items-center shrink-0">
            <a
              href="#apps"
              className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#0B0F17] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#3BF4FF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
            >
              Explore Apps
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main id="top" className="relative z-10 flex-1">
        {/* Studio Header / Hero Section */}
        <header className="mx-auto max-w-6xl px-6 pt-14 pb-16 sm:pt-20 sm:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Logo Badge, Title, Tagline, Primary CTA */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="flex items-center gap-4">
                <StudioLogoBadge size="lg" />
                <div className="text-xs font-medium tracking-[0.01em] text-slate-400">
                  <span>Independent Mobile Studio</span>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Google Play Developer</span>
                </div>
              </div>

              <h1 className="mt-7 font-display text-4xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                M13 Studio
              </h1>

              <p className="mt-4 max-w-xl text-lg font-medium leading-relaxed tracking-[0.01em] text-[#00F0FF] sm:text-xl">
                Fast, lightweight, and engaging mobile apps &amp; games
              </p>

              <p className="mt-4 max-w-lg text-[15px] leading-relaxed tracking-[0.01em] text-slate-300 sm:text-base">
                We design focused Android experiences built for quick sessions, crisp visual
                clarity, and minimal device overhead—without bloat or distractions.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#apps"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-sm font-semibold text-[#0B0F17] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#3BF4FF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                >
                  <span>Browse Play Store Apps</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="turbotables/"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#131B2E] px-5 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00F0FF]/50 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                >
                  <span>Turbo Tables Overview</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Inline Vector Command-Center Device Visual */}
            <div className="lg:col-span-6">
              <CommandCenterHeroVisual />
            </div>
          </div>

          {/* Full-width Studio Specs Strip below Hero Split */}
          <div className="mt-14 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3">
            <div className="flex items-start gap-3">
              <Zap className="mt-0.5 h-5 w-5 shrink-0 text-[#00F0FF]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-100">Speed-First Engineering</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Responsive frame pacing and compact builds tuned for instant launch.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#00F0FF]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-100">Built for Google Play</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Clean touch ergonomics designed for phones and tablets of every screen size.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#00F0FF]" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-slate-100">Clear Privacy Policies</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  Straightforward, transparent documentation published alongside every app.
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Play Store Apps Grid Section */}
        <section
          id="apps"
          aria-labelledby="apps-heading"
          className="border-t border-white/[0.07] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-medium tracking-[0.02em] text-[#00F0FF]">
                  Google Play Catalog
                </p>
                <h2
                  id="apps-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-3xl"
                >
                  Published &amp; Upcoming Apps
                </h2>
              </div>

              {/* Interactive Release Filter Control */}
              <div
                role="tablist"
                aria-label="Filter releases by status"
                className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-700/60 bg-[#131B2E] p-1 sm:self-auto"
              >
                {(
                  [
                    { key: 'all', label: 'All Releases' },
                    { key: 'published', label: 'Published' },
                    { key: 'upcoming', label: 'Upcoming' },
                  ] as const
                ).map((tab) => {
                  const isActive = filter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setFilter(tab.key)}
                      className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                        isActive
                          ? 'bg-[#00F0FF] text-[#0B0F17] font-semibold'
                          : 'text-slate-300 hover:text-slate-50'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Responsive Apps Grid — adapts automatically from 1–2 cards to 3+ apps */}
            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                visibleReleases.length >= 3
                  ? 'md:grid-cols-2 lg:grid-cols-3'
                  : 'lg:grid-cols-12'
              }`}
            >
              {visibleReleases.map((app) => {
                const overviewUrl = app.overviewHref ?? (app.slug ? `${app.slug}/` : undefined);
                const privacyUrl =
                  app.privacyHref ?? (app.slug ? `${app.slug}/privacy-policy.html` : undefined);
                const spanClass =
                  visibleReleases.length >= 3
                    ? ''
                    : visibleReleases.length === 1
                      ? 'lg:col-span-12'
                      : app.status === 'published'
                        ? 'lg:col-span-7'
                        : 'lg:col-span-5';

                if (app.status === 'published') {
                  const isCopied = copiedPackageId === app.packageId;

                  return (
                    <article
                      key={app.id}
                      className={`flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#131B2E] p-6 transition-colors duration-150 hover:border-[#00F0FF]/45 sm:p-8 ${spanClass}`}
                    >
                      <div>
                        {/* Top Identity Row */}
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                          {app.id === 'turbo-tables' ? (
                            <TurboTablesEmblem />
                          ) : (
                            <GenericAppEmblem label={app.title} />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                              <span>{app.platform}</span>
                              <span aria-hidden="true">·</span>
                              <span>{app.category}</span>
                            </div>
                            <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-50">
                              {app.title}
                            </h3>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="mt-5 text-[15px] leading-relaxed tracking-[0.01em] text-slate-300">
                          {app.summary}
                        </p>

                        {/* Clean unboxed highlights with typographic separators */}
                        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400">
                          {app.highlights.map((highlight, idx) => (
                            <React.Fragment key={highlight}>
                              {idx > 0 && (
                                <span className="text-slate-600" aria-hidden="true">
                                  ·
                                </span>
                              )}
                              <span>{highlight}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        {/* Package Identifier Row with Copy Affordance */}
                        {app.packageId && (
                          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                            <div className="min-w-0">
                              <span className="block text-xs text-slate-400">
                                Package Identifier
                              </span>
                              <code className="mt-0.5 block truncate font-mono text-xs text-[#00F0FF] sm:text-[13px]">
                                {app.packageId}
                              </code>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyPackageId(app.packageId!)}
                              aria-label={`Copy package ID ${app.packageId}`}
                              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0B0F17] px-3 py-2 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00F0FF]/50 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#00F0FF]" aria-hidden="true" />
                                  <span className="text-[#00F0FF]">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                                  <span>Copy ID</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Card Actions */}
                      <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                        {overviewUrl && (
                          <a
                            href={overviewUrl}
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-sm font-semibold text-[#0B0F17] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#3BF4FF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                          >
                            <span>Overview</span>
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        )}

                        {privacyUrl && (
                          <a
                            href={privacyUrl}
                            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-600/80 bg-[#0B0F17]/70 px-5 py-2.5 text-sm font-medium text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00F0FF]/60 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                          >
                            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                            <span>Privacy Policy</span>
                          </a>
                        )}
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={app.id}
                    className={`flex flex-col justify-between rounded-2xl border-2 border-dashed border-slate-700/80 bg-[#131B2E]/45 p-6 sm:p-8 ${spanClass}`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <UpcomingWireframeEmblem />
                        <span className="inline-flex items-center rounded-md border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-2.5 py-1 text-xs font-semibold text-[#00F0FF] whitespace-nowrap shrink-0">
                          Coming Soon
                        </span>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-400">
                        <span>{app.platform}</span>
                        <span aria-hidden="true">·</span>
                        <span>{app.category}</span>
                      </div>

                      <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-100">
                        {app.title}
                      </h3>

                      <p className="mt-3.5 text-[15px] leading-relaxed tracking-[0.01em] text-slate-300">
                        {app.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400">
                        {app.highlights.map((highlight, idx) => (
                          <React.Fragment key={highlight}>
                            {idx > 0 && (
                              <span className="text-slate-600" aria-hidden="true">
                                ·
                              </span>
                            )}
                            <span>{highlight}</span>
                          </React.Fragment>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Launch Notification Toggle / Form */}
                    <div className="mt-7 border-t border-white/[0.08] pt-5">
                      {notifySubmitted ? (
                        <div
                          role="status"
                          className="flex items-center gap-2 text-sm font-medium text-[#00F0FF]"
                        >
                          <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>You are on the early release list for our next app.</span>
                        </div>
                      ) : showNotifyForm ? (
                        <form onSubmit={handleNotifySubmit} noValidate className="space-y-3">
                          <label
                            htmlFor="upcoming-notify-email"
                            className="block text-xs font-medium text-slate-300"
                          >
                            Get notified on Google Play launch
                          </label>
                          <div className="flex flex-col gap-2 sm:flex-row">
                            <input
                              id="upcoming-notify-email"
                              type="email"
                              value={notifyEmail}
                              onChange={(event) => {
                                setNotifyEmail(event.target.value);
                                if (notifyError) setNotifyError('');
                              }}
                              placeholder="you@example.com"
                              className="min-h-[42px] flex-1 rounded-lg border border-slate-700 bg-[#0B0F17] px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-[#00F0FF] focus:outline-none"
                            />
                            <button
                              type="submit"
                              className="inline-flex min-h-[42px] items-center justify-center rounded-lg bg-[#00F0FF] px-4 py-2 text-xs font-semibold text-[#0B0F17] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3BF4FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                            >
                              Notify Me
                            </button>
                          </div>
                          {notifyError && (
                            <p role="alert" className="text-xs text-rose-400">
                              {notifyError}
                            </p>
                          )}
                        </form>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setShowNotifyForm(true)}
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B0F17]/75 px-4 py-2.5 text-sm font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00F0FF]/50 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                        >
                          <Bell className="h-4 w-4 text-[#00F0FF]" aria-hidden="true" />
                          <span>Request Launch Notice</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Studio Principles Section */}
        <section
          id="principles"
          aria-labelledby="principles-heading"
          className="border-t border-white/[0.07] py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.02em] text-[#00F0FF]">
                Engineering Approach
              </p>
              <h2
                id="principles-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50 [text-wrap:balance] sm:text-3xl"
              >
                How M13 Studio builds mobile software
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {STUDIO_PRINCIPLES.map((principle) => (
                <div
                  key={principle.index}
                  className="border-t border-slate-800 pt-6"
                >
                  <span className="font-mono text-xs font-medium tabular-nums text-[#00F0FF]">
                    {principle.index}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-100">
                    {principle.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-slate-400">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/[0.08] bg-[#0B0F17]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <StudioLogoBadge size="sm" />
            <p className="text-sm text-slate-400">
              &copy; {new Date().getFullYear()} M13 Studio. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-400">
            <a
              href="turbotables/"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#00F0FF]"
            >
              Turbo Tables Overview
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href="turbotables/privacy-policy.html"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#00F0FF]"
            >
              Privacy Policy
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <span className="font-mono tabular-nums text-slate-500">
              Build {BUILD_NUMBER}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
