/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useId, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ShieldCheck,
  Smartphone,
  X,
  Zap,
} from 'lucide-react';

const BUILD_NUMBER = 15;

type ReleaseFilter = 'all' | 'published' | 'upcoming';

interface AppScreenshot {
  src: string;
  label: string;
  caption: string;
  alt: string;
}

interface ReleaseItem {
  id: string;
  slug?: string;
  title: string;
  status: 'published' | 'upcoming';
  statusBadge?: string;
  category: string;
  platform: string;
  packageId?: string;
  summary: string;
  highlights: string[];
  screenshots?: AppScreenshot[];
  overviewHref?: string;
  overviewLabel?: string;
  privacyHref?: string;
}

const TURBO_TABLES_SCREENSHOTS: AppScreenshot[] = [
  {
    src: './assets/aistudio/screenshot_7_aaf9609f.png',
    label: 'Speed Run',
    caption: '3-lane synthwave gameplay with instant combo streaks and tap, swipe, or button controls.',
    alt: 'Turbo Tables : Speed run gameplay showing Dashy collecting the correct answer 2 x 4 = 8 on a 3-lane track',
  },
  {
    src: './assets/aistudio/screenshot_3_01cd6992.png',
    label: 'Table Picker',
    caption: 'Choose Slow or Normal speed, tables up to 25, Mixed Mode, and unlockable runner heroes.',
    alt: 'Turbo Tables : Speed run home screen showing Runner Dashy, Slow and Normal speed toggles, and times tables 1 to 25',
  },
  {
    src: './assets/aistudio/screenshot_6_c73ab84a.png',
    label: 'Combo Burst',
    caption: 'Real-time visual rewards, progress tracking, and distraction-free mental math practice.',
    alt: 'Turbo Tables : Speed run center-lane gameplay celebrating 2 x 2 = 4 with star burst effects',
  },
];

const T13_SCREENSHOTS: AppScreenshot[] = [
  {
    src: './assets/aistudio/screenshot_4__1__643548c3.png',
    label: 'Chapter Quiz',
    caption: 'Structured dark-mode question cards with difficulty level, chapter tags, energy counter, and live score.',
    alt: 'T13 quiz question on Advanced Options, .ini and Catalogs asking about firm directory option',
  },
  {
    src: './assets/aistudio/screenshot_5__1__e2fab5a4.png',
    label: 'Instant +5 XP',
    caption: 'Verify Tekla Structures options with instant green confirmation, +5 XP rewards, and concise explanations.',
    alt: 'T13 quiz showing green Correct confirmation for XS_FIRM with +5 XP and explanation box',
  },
  {
    src: './assets/aistudio/screenshot_6__1__dc3d9418.png',
    label: 'Mistake Review',
    caption: 'Missed answers highlight the verified Tekla Structures option alongside a direct technical explanation.',
    alt: 'T13 quiz explaining XS_EXTERNAL_EXCEL_DESIGN_PATH after an incorrect selection',
  },
];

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
      'A 3-lane multiplication speed runner featuring unlockable heroes, tables 1–25 plus Mixed Mode, and Slow or Normal pacing—engineered with zero ads and offline-first speed.',
    highlights: ['Tables 1–25 & Mixed Mode', '6 Unlockable Heroes', 'Zero Ads · Offline Ready'],
    screenshots: TURBO_TABLES_SCREENSHOTS,
    overviewHref: 'turbotables/',
    privacyHref: 'turbotables/privacy-policy.html',
  },
  {
    id: 't13-tekla-quiz',
    slug: 't13-tekla-quiz',
    title: 'T13: Quiz on Tekla Structures',
    status: 'published',
    statusBadge: 'Closed Testing on Google Play',
    category: 'Structural BIM & Engineering',
    platform: 'Google Play · Android',
    packageId: 'com.m13studio.t13quiz',
    summary:
      'Master Tekla Structures with 3,632 verified detailing questions across 20 structured chapters.',
    highlights: ['3,632 Verified Questions', '20 Chapters · Offline Bank', '30s Speed Drill'],
    screenshots: T13_SCREENSHOTS,
    overviewHref: './t13-tekla-quiz/index.html',
    overviewLabel: 'View App',
    privacyHref: './t13-tekla-quiz/privacy-policy.html',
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
        <path
          d="M12 3H52L61 12V52L52 61H12L3 52V12L12 3Z"
          fill={`url(#${bgId})`}
          stroke="#334155"
          strokeWidth="1.5"
        />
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

function T13QuizEmblem() {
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
          d="M16 17H48M16 47H48M32 17V47"
          stroke="#334155"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="17" r="2" fill="#00F0FF" />
        <circle cx="42" cy="17" r="2" fill="#00F0FF" />
        <circle cx="22" cy="47" r="2" fill="#00F0FF" />
        <circle cx="42" cy="47" r="2" fill="#00F0FF" />
        <rect
          x="13"
          y="22"
          width="38"
          height="20"
          rx="5"
          fill="#0B0F17"
          stroke="#00F0FF"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <text
          x="32"
          y="36.5"
          textAnchor="middle"
          fontFamily="Outfit, system-ui, sans-serif"
          fontSize="14"
          fontWeight="800"
          letterSpacing="-0.3"
        >
          <tspan fill="#FFFFFF">T</tspan>
          <tspan fill="#00F0FF">13</tspan>
        </text>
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

function HeroScreenshotShowcase({
  activeIndex,
  onSelect,
  onOpenLightbox,
}: {
  activeIndex: number;
  onSelect: (index: number) => void;
  onOpenLightbox: (index: number) => void;
}) {
  const activeShot = TURBO_TABLES_SCREENSHOTS[activeIndex];
  const leftIndex = (activeIndex + TURBO_TABLES_SCREENSHOTS.length - 1) % TURBO_TABLES_SCREENSHOTS.length;
  const rightIndex = (activeIndex + 1) % TURBO_TABLES_SCREENSHOTS.length;

  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-700/50 bg-[#131B2E] p-6 sm:p-7">
      {/* Subtle architectural grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,240,255,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      {/* Showcase top label */}
      <div className="relative z-10 flex items-center justify-between gap-4 text-xs text-slate-400">
        <span className="font-medium text-slate-200">Turbo Tables : Speed run</span>
        <span>Actual Gameplay Capture</span>
      </div>

      {/* 3-Device Layered Stage */}
      <div className="relative z-10 my-5 flex items-center justify-center gap-3 sm:gap-5">
        {/* Left peeking screen */}
        <button
          type="button"
          onClick={() => onSelect(leftIndex)}
          aria-label={`Preview ${TURBO_TABLES_SCREENSHOTS[leftIndex].label}`}
          className="hidden sm:block w-[112px] shrink-0 overflow-hidden rounded-[20px] border border-slate-700/70 bg-[#0B0F17] p-1 opacity-55 transition-all duration-150 hover:opacity-90 hover:border-[#00F0FF]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
        >
          <img
            src={TURBO_TABLES_SCREENSHOTS[leftIndex].src}
            alt={TURBO_TABLES_SCREENSHOTS[leftIndex].alt}
            referrerPolicy="no-referrer"
            className="aspect-[9/19.5] w-full rounded-[16px] object-cover"
          />
        </button>

        {/* Center focal device frame */}
        <button
          type="button"
          onClick={() => onOpenLightbox(activeIndex)}
          aria-label={`Open full view of ${activeShot.label} screenshot`}
          className="group relative w-[188px] sm:w-[206px] shrink-0 overflow-hidden rounded-[28px] border-2 border-[#00F0FF]/45 bg-[#0B0F17] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.55)] transition-transform duration-150 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
        >
          <img
            src={activeShot.src}
            alt={activeShot.alt}
            referrerPolicy="no-referrer"
            className="aspect-[9/19.5] w-full rounded-[22px] object-cover"
          />
          <span className="pointer-events-none absolute inset-x-3 bottom-3 rounded-lg bg-[#0B0F17]/85 px-2.5 py-1 text-[11px] font-medium text-slate-200 opacity-0 backdrop-blur-sm transition-opacity duration-150 group-hover:opacity-100">
            Click to enlarge
          </span>
        </button>

        {/* Right peeking screen */}
        <button
          type="button"
          onClick={() => onSelect(rightIndex)}
          aria-label={`Preview ${TURBO_TABLES_SCREENSHOTS[rightIndex].label}`}
          className="hidden sm:block w-[112px] shrink-0 overflow-hidden rounded-[20px] border border-slate-700/70 bg-[#0B0F17] p-1 opacity-55 transition-all duration-150 hover:opacity-90 hover:border-[#00F0FF]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
        >
          <img
            src={TURBO_TABLES_SCREENSHOTS[rightIndex].src}
            alt={TURBO_TABLES_SCREENSHOTS[rightIndex].alt}
            referrerPolicy="no-referrer"
            className="aspect-[9/19.5] w-full rounded-[16px] object-cover"
          />
        </button>
      </div>

      {/* Screen Switcher Controls */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-1.5">
        {TURBO_TABLES_SCREENSHOTS.map((shot, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={shot.src}
              type="button"
              onClick={() => onSelect(idx)}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF] ${
                isActive
                  ? 'bg-[#00F0FF] text-[#0B0F17] font-semibold'
                  : 'bg-[#0B0F17]/80 text-slate-300 hover:text-slate-50'
              }`}
            >
              {shot.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState<ReleaseFilter>('all');
  const [heroShotIndex, setHeroShotIndex] = useState<number>(0);
  const [lightboxState, setLightboxState] = useState<{
    shots: AppScreenshot[];
    index: number;
    appTitle: string;
  } | null>(null);
  const [copiedPackageId, setCopiedPackageId] = useState<string | null>(null);
  const [showNotifyForm, setShowNotifyForm] = useState(false);
  const [notifyEmail, setNotifyEmail] = useState('');
  const [notifyError, setNotifyError] = useState('');
  const [notifySubmitted, setNotifySubmitted] = useState(false);

  const visibleReleases = RELEASES.filter((item) => {
    if (filter === 'all') return true;
    return item.status === filter;
  });

  useEffect(() => {
    if (lightboxState === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxState(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev === null
            ? null
            : { ...prev, index: (prev.index + 1) % prev.shots.length }
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev === null
            ? null
            : { ...prev, index: (prev.index + prev.shots.length - 1) % prev.shots.length }
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState]);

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
    <div className="min-h-screen overflow-x-hidden bg-[#0B0F17] text-slate-100 flex flex-col">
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
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:gap-8 sm:px-6">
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
              href="./t13-tekla-quiz/index.html"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00F0FF]"
            >
              T13 Quiz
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

            {/* Right Column: Live Turbo Tables Screenshot Showcase */}
            <div className="lg:col-span-6">
              <HeroScreenshotShowcase
                activeIndex={heroShotIndex}
                onSelect={setHeroShotIndex}
                onOpenLightbox={(idx) =>
                  setLightboxState({
                    shots: TURBO_TABLES_SCREENSHOTS,
                    index: idx,
                    appTitle: 'Turbo Tables : Speed run',
                  })
                }
              />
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
                const isThreeUp = visibleReleases.length >= 3;
                const spanClass = isThreeUp
                  ? ''
                  : visibleReleases.length === 1
                    ? 'lg:col-span-12'
                    : app.status === 'published'
                      ? 'lg:col-span-6'
                      : 'lg:col-span-5';

                if (app.status === 'published') {
                  const isCopied = copiedPackageId === app.packageId;

                  return (
                    <article
                      key={app.id}
                      className={`flex flex-col justify-between rounded-2xl border border-slate-700/60 bg-[#131B2E] p-6 transition-colors duration-150 hover:border-[#00F0FF]/45 ${isThreeUp ? '' : 'sm:p-8'} ${spanClass}`}
                    >
                      <div>
                        {/* Top Identity Row */}
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                          {app.id === 'turbo-tables' ? (
                            <TurboTablesEmblem />
                          ) : app.id === 't13-tekla-quiz' ? (
                            <T13QuizEmblem />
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
                            {app.statusBadge && (
                              <span className="mt-2.5 inline-flex items-center rounded-md border border-[#00F0FF]/40 bg-[#00F0FF]/10 px-2.5 py-1 text-xs font-semibold text-[#00F0FF] whitespace-nowrap">
                                {app.statusBadge}
                              </span>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <p className="mt-5 text-[15px] leading-relaxed tracking-[0.01em] text-slate-300">
                          {app.summary}
                        </p>

                        {/* Clean unboxed highlights with typographic separators */}
                        <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400">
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

                        {/* App Screenshots Strip */}
                        {app.screenshots && app.screenshots.length > 0 && (
                          <div className="mt-6 grid grid-cols-3 gap-3">
                            {app.screenshots.map((shot, idx) => (
                              <button
                                key={shot.src}
                                type="button"
                                onClick={() =>
                                  setLightboxState({
                                    shots: app.screenshots!,
                                    index: idx,
                                    appTitle: app.title,
                                  })
                                }
                                aria-label={`Inspect ${shot.label} screenshot`}
                                className="group relative overflow-hidden rounded-xl border border-slate-700/70 bg-[#0B0F17] p-1 transition-all duration-150 hover:border-[#00F0FF]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00F0FF]"
                              >
                                <img
                                  src={shot.src}
                                  alt={shot.alt}
                                  loading="lazy"
                                  referrerPolicy="no-referrer"
                                  className="aspect-[9/16] w-full rounded-lg object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]"
                                />
                              </button>
                            ))}
                          </div>
                        )}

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
                            <span>{app.overviewLabel ?? 'Overview'}</span>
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
              Turbo Tables
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href="./t13-tekla-quiz/index.html"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#00F0FF]"
            >
              T13 Tekla Quiz
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href="turbotables/privacy-policy.html"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#00F0FF]"
            >
              Turbo Tables Privacy
            </a>
            <span className="text-slate-700" aria-hidden="true">
              ·
            </span>
            <a
              href="./t13-tekla-quiz/privacy-policy.html"
              className="whitespace-nowrap transition-colors duration-150 hover:text-[#00F0FF]"
            >
              T13 Privacy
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

      {/* Fullscreen Screenshot Lightbox */}
      {lightboxState !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${lightboxState.appTitle} screenshot preview`}
          onClick={() => setLightboxState(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F17]/92 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-md flex-col items-center gap-4"
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div className="text-sm font-medium text-slate-200">
                <span>{lightboxState.shots[lightboxState.index].label}</span>
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-xs tabular-nums text-slate-400">
                  {lightboxState.index + 1} / {lightboxState.shots.length}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setLightboxState(null)}
                aria-label="Close screenshot preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#131B2E] text-slate-200 transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex items-center justify-center">
              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev === null
                      ? null
                      : {
                          ...prev,
                          index: (prev.index + prev.shots.length - 1) % prev.shots.length,
                        }
                  )
                }
                aria-label="Previous screenshot"
                className="mr-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#131B2E] text-slate-200 transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="overflow-hidden rounded-[28px] border-2 border-[#00F0FF]/40 bg-[#0B0F17] p-1.5 shadow-2xl">
                <img
                  src={lightboxState.shots[lightboxState.index].src}
                  alt={lightboxState.shots[lightboxState.index].alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto rounded-[22px] object-contain"
                />
              </div>

              <button
                type="button"
                onClick={() =>
                  setLightboxState((prev) =>
                    prev === null
                      ? null
                      : {
                          ...prev,
                          index: (prev.index + 1) % prev.shots.length,
                        }
                  )
                }
                aria-label="Next screenshot"
                className="ml-3 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#131B2E] text-slate-200 transition-colors hover:border-[#00F0FF]/60 hover:text-[#00F0FF] focus-visible:outline-2 focus-visible:outline-[#00F0FF]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="max-w-sm text-center text-xs leading-relaxed text-slate-400">
              {lightboxState.shots[lightboxState.index].caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
