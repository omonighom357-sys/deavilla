import { useState, useEffect, useRef, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowDown, ArrowUp, Lock, LockOpen } from 'lucide-react';
import {
  HOTEL_EXTERIOR_SRC,
  HOTEL_INFO,
  HOTEL_SPACES,
  HotelSuite,
  formatNaira,
} from '../data/hotelData';
import { DeAvilaCrest } from './DeAvilaCrest';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface DoubleDoorPortalProps {
  id: string;
  variant: 'entrance' | 'exit';
  isOpen: boolean;
  isLockedGate?: boolean;
  onUnlockComplete?: () => void;
  onToggleOpen: (open: boolean) => void;
  selectedSuiteId: string;
  onSelectSuite: (suite: HotelSuite, scrollTargetId?: string) => void;
  onExploreDirection: () => void;
}

export function DoubleDoorPortal({
  id,
  variant,
  isOpen,
  isLockedGate = false,
  onUnlockComplete,
  onToggleOpen,
  selectedSuiteId,
  onSelectSuite,
  onExploreDirection,
}: DoubleDoorPortalProps) {
  const [unlockPhase, setUnlockPhase] = useState<'locked' | 'unlatching' | 'open'>(
    isOpen ? 'open' : 'locked'
  );
  const [seamFlareActive, setSeamFlareActive] = useState(false);
  const [alcoveRevealed, setAlcoveRevealed] = useState(isOpen);

  const sectionRef = useRef<HTMLElement>(null);
  const medallionWrapRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, isOpen);

  useEffect(() => {
    if (isOpen && unlockPhase === 'locked') {
      setUnlockPhase('open');
    } else if (!isOpen && unlockPhase !== 'locked') {
      setUnlockPhase('locked');
      setAlcoveRevealed(false);
    }
  }, [isOpen, unlockPhase]);

  useEffect(() => {
    if (unlockPhase === 'open') {
      const t = window.setTimeout(() => setAlcoveRevealed(true), 120);
      return () => window.clearTimeout(t);
    } else {
      setAlcoveRevealed(false);
    }
  }, [unlockPhase]);

  const handleOpenSequence = () => {
    if (unlockPhase !== 'locked') return;

    // Phase 1: Lift the champagne-brass padlock shackle & flare sapphire seam light
    setUnlockPhase('unlatching');
    setSeamFlareActive(true);

    // Phase 2: Swing the black marble double doors wide open
    window.setTimeout(() => {
      setUnlockPhase('open');
      onToggleOpen(true);
    }, 520);

    // Phase 3: Launch the De-Avila architectural photo reel once doors part smoothly
    if (onUnlockComplete) {
      window.setTimeout(() => {
        onUnlockComplete();
      }, 1500);
    }

    window.setTimeout(() => {
      setSeamFlareActive(false);
    }, 1250);
  };

  const handleCloseDoors = () => {
    setAlcoveRevealed(false);
    setUnlockPhase('locked');
    onToggleOpen(false);
  };

  const handleDoorPointerMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || doorsVisuallyOpen) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const node = medallionWrapRef.current;
    if (!node) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rotY = nx * 7;
    const rotX = -ny * 7;
    node.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handleDoorPointerLeave = () => {
    if (medallionWrapRef.current) {
      medallionWrapRef.current.style.transform =
        'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const handleCardMove = (e: ReactMouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    e.currentTarget.style.setProperty('--mx', `${x.toFixed(1)}%`);
    e.currentTarget.style.setProperty('--my', `${y.toFixed(1)}%`);
  };

  const isEntrance = variant === 'entrance';
  const doorsVisuallyOpen = unlockPhase === 'open';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`relative w-full bg-[#060A12] text-[#F1F5F9] overflow-hidden flex flex-col justify-between transition-all duration-700 ${
        isLockedGate && !doorsVisuallyOpen
          ? 'h-[100dvh] py-4 sm:py-6 px-3 sm:px-8 lg:px-12'
          : isLockedGate
            ? 'min-h-[100dvh] py-6 sm:py-10 px-4 sm:px-8 lg:px-12'
            : !doorsVisuallyOpen
              ? 'h-[92dvh] min-h-[560px] py-10 px-4 sm:px-8 lg:px-12 border-y border-white/10'
              : 'min-h-[94vh] py-20 px-4 sm:px-8 lg:px-12 border-y border-white/10'
      }`}
    >
      {/* Subtle Ambient De-Avila Exterior Backdrop Glow Behind the Locked Doors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.16)_0%,rgba(201,164,92,0.06)_38%,rgba(6,10,18,0)_72%)] animate-ambient-breath"
      />

      {doorsVisuallyOpen && (
        <div className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-end shrink-0 animate-luxury-fade">
          <MagneticButton
            type="button"
            onClick={handleCloseDoors}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#F1F5F9] bg-[#10192A] border border-white/15 rounded-md hover:border-[#60A5FA]/70 hover:text-[#93C5FD] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Close &amp; Lock Doors</span>
          </MagneticButton>
        </div>
      )}

      {/* Center 3D Double-Door Stage */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-3 sm:my-6 flex-1 min-h-0 flex items-center justify-center">
        <div
          onMouseMove={handleDoorPointerMove}
          onMouseLeave={handleDoorPointerLeave}
          className={`door-stage relative w-full ${
            doorsVisuallyOpen
              ? 'min-h-[560px] lg:min-h-[620px]'
              : 'h-full max-h-[680px]'
          } rounded-2xl border border-[#60A5FA]/28 bg-[#0C1423] shadow-[0_32px_90px_rgba(0,0,0,0.88)] overflow-hidden ${
            doorsVisuallyOpen ? 'doors-open' : ''
          }`}
        >
          {/* Interior Illuminated 5-Space Alcove (Revealed behind swinging doors) */}
          <div
            className={`${
              doorsVisuallyOpen
                ? 'relative opacity-100 min-h-[560px] lg:min-h-[620px]'
                : 'absolute inset-0 overflow-hidden opacity-0 pointer-events-none'
            } z-0 w-full h-full p-6 sm:p-10 flex flex-col justify-between transition-opacity duration-500 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_55%),linear-gradient(180deg,#121E33_0%,#0C1423_58%,#080D17_100%)]`}
          >
            <div
              className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                opacity: alcoveRevealed ? 1 : 0,
                transform: alcoveRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 18px, 0)',
              }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#C9A45C]/70 shrink-0 shadow-md transition-transform duration-700 hover:scale-105">
                  <DeAvilaCrest />
                </div>
                <div>
                  <p className="text-xs text-[#93C5FD] font-medium tracking-wide">
                    {isEntrance ? 'Welcome Inside · Suite Alcove' : 'Complete Residence Archive'}
                  </p>
                  <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#F1F5F9] mt-0.5">
                    Signature Spaces of De-Avila Hotel
                  </h2>
                </div>
              </div>
              <p className="text-sm text-[#CBD5E1] max-w-sm">
                Select any room to open the booking drawer immediately, or explore the full stay below.
              </p>
            </div>

            {/* 5 Illuminated Spaces Grid */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 my-6 will-change-transform"
              style={{
                transform: reducedMotion
                  ? undefined
                  : 'translate3d(0, calc(var(--scroll-center, 0) * -8px), 0)',
              }}
            >
              {HOTEL_SPACES.map((space, idx) => {
                const isSelected = space.id === selectedSuiteId;
                return (
                  <button
                    key={space.id}
                    type="button"
                    onClick={() => onSelectSuite(space)}
                    onMouseMove={handleCardMove}
                    style={{
                      transitionDelay: alcoveRevealed ? `${140 + idx * 75}ms` : '0ms',
                      opacity: alcoveRevealed ? 1 : 0,
                      transform: alcoveRevealed
                        ? 'translate3d(0, 0, 0) scale(1)'
                        : 'translate3d(0, 26px, 0) scale(0.96)',
                      clipPath: alcoveRevealed
                        ? 'inset(0% 0% 0% 0%)'
                        : 'inset(14% 0% 0% 0%)',
                    }}
                    className={`card-spotlight group text-left rounded-xl overflow-hidden border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex flex-col bg-[#0A101B]/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60A5FA] ${
                      isSelected
                        ? 'border-[#C9A45C] -translate-y-1 shadow-[0_12px_30px_rgba(201,164,92,0.18)]'
                        : 'border-white/12 hover:border-[#60A5FA]/70 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111C30]">
                      <ResilientImage
                        src={space.image}
                        alt={space.name}
                        title={space.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-[11px] font-mono-tabular text-[#F1F5F9]/90 transition-transform duration-300 group-hover:translate-x-0.5">
                        {space.code}
                      </span>
                    </div>
                    <div className="p-3.5 flex-1 flex flex-col justify-between gap-2 relative z-10">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#F1F5F9] leading-snug group-hover:text-[#93C5FD] transition-colors">
                          {space.name}
                        </h3>
                        <p className="text-xs text-[#94A3B8] mt-1">
                          {space.bedType} · {space.sizeSqm} m²
                        </p>
                      </div>
                      <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
                        <span className="font-mono-tabular text-[#DFC07A] font-medium">
                          {space.bookable ? `${formatNaira(space.nightlyRate)} / night` : 'Exterior View'}
                        </span>
                        <span className="text-[#E2E8F0] group-hover:text-[#93C5FD] font-medium transition-transform duration-300 group-hover:translate-x-0.5">
                          {space.bookable ? 'Book Room' : 'Residence'}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Illuminated Baseline */}
            <div
              className="pt-4 border-t border-[#60A5FA]/20 flex flex-wrap items-center justify-between gap-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transitionDelay: alcoveRevealed ? '460ms' : '0ms',
                opacity: alcoveRevealed ? 1 : 0,
                transform: alcoveRevealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 14px, 0)',
              }}
            >
              <div className="text-xs text-[#CBD5E1]">
                <span>Check-in {HOTEL_INFO.checkIn}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span>{HOTEL_INFO.receptionHours}</span>
              </div>
              <MagneticButton
                type="button"
                onClick={onExploreDirection}
                className="group inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold bg-[#C9A45C] text-[#070C15] rounded-md hover:bg-[#DFC07A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1F5F9] relative overflow-hidden sheen-sweep"
              >
                <span>{isEntrance ? 'Explore Hotel' : 'Return Upward Through Hotel'}</span>
                {isEntrance ? (
                  <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
                ) : (
                  <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
                )}
              </MagneticButton>
            </div>
          </div>

          {/* 3D Double Door Leaves Overlay (Black Marble & Sapphire Trim Echoing De-Avila Gatehouse) */}
          <div
            className={`absolute inset-0 z-20 flex ${
              doorsVisuallyOpen ? 'pointer-events-none' : 'pointer-events-auto'
            }`}
          >
            {/* Subtle Exterior Facade Reflection Across Both Closed Door Leaves */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-luminosity"
            >
              <ResilientImage
                src={HOTEL_EXTERIOR_SRC}
                alt=""
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Left Door Leaf */}
            <div className="door-leaf-left relative w-1/2 h-full bg-gradient-to-br from-[#121D32]/96 via-[#0A101B]/96 to-[#05080F]/98 border-r border-black/90 flex items-center justify-end pr-3 sm:pr-12 shadow-[inset_-18px_0_40px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-3 sm:inset-7 border border-[#C9A45C]/24 pointer-events-none rounded-sm" />
              <div className="absolute inset-6 sm:inset-12 border border-[#60A5FA]/18 pointer-events-none rounded-sm" />
              <div className="absolute inset-y-10 left-5 sm:left-14 w-px bg-gradient-to-b from-transparent via-[#60A5FA]/35 to-transparent pointer-events-none" />

              {/* Vertical Brushed Champagne Door Pull (Left) */}
              <div className="relative z-10 flex items-center mr-16 sm:mr-24">
                <div className="w-2 sm:w-3 h-28 sm:h-52 rounded-full bg-gradient-to-b from-[#F5E4BC] via-[#C9A45C] to-[#7D5E26] shadow-[0_10px_28px_rgba(0,0,0,0.75)] border border-[#FFF2CE]/40" />
              </div>
            </div>

            {/* Right Door Leaf */}
            <div className="door-leaf-right relative w-1/2 h-full bg-gradient-to-bl from-[#121D32]/96 via-[#0A101B]/96 to-[#05080F]/98 border-l border-[#60A5FA]/20 flex items-center justify-start pl-3 sm:pl-12 shadow-[inset_18px_0_40px_rgba(0,0,0,0.65)]">
              <div className="absolute inset-3 sm:inset-7 border border-[#C9A45C]/24 pointer-events-none rounded-sm" />
              <div className="absolute inset-6 sm:inset-12 border border-[#60A5FA]/18 pointer-events-none rounded-sm" />
              <div className="absolute inset-y-10 right-5 sm:right-14 w-px bg-gradient-to-b from-transparent via-[#60A5FA]/35 to-transparent pointer-events-none" />

              {/* Vertical Brushed Champagne Door Pull (Right) */}
              <div className="relative z-10 flex items-center ml-16 sm:ml-24">
                <div className="w-2 sm:w-3 h-28 sm:h-52 rounded-full bg-gradient-to-b from-[#F5E4BC] via-[#C9A45C] to-[#7D5E26] shadow-[0_10px_28px_rgba(0,0,0,0.75)] border border-[#FFF2CE]/40" />
              </div>
            </div>

            {/* Sapphire-and-Ivory Seam Flare During Unlock */}
            {seamFlareActive && (
              <div
                aria-hidden="true"
                className="animate-seam-flare absolute inset-y-0 left-1/2 -translate-x-1/2 w-2.5 bg-gradient-to-r from-transparent via-[#93C5FD] to-transparent blur-[2px] z-30 pointer-events-none"
              />
            )}

            {/* Center Padlock Crest Medallion & "Open Door" Sign Directly Below */}
            {!doorsVisuallyOpen && (
              <div
                ref={medallionWrapRef}
                className={`absolute inset-0 z-30 flex flex-col items-center justify-center px-4 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform ${
                  unlockPhase === 'unlatching' ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
                }`}
              >
                {/* Sculptural Padlock Framing the Centered De-Avila Crest */}
                <button
                  type="button"
                  onClick={handleOpenSequence}
                  aria-label="Unlock De-Avila Hotel Door"
                  className={`group relative flex flex-col items-center cursor-pointer focus-visible:outline-none ${
                    unlockPhase === 'unlatching' ? 'padlock-unlocked' : ''
                  }`}
                >
                  {/* Champagne Brass Padlock Shackle Arch */}
                  <svg
                    viewBox="0 0 120 72"
                    className="padlock-shackle w-20 sm:w-28 h-12 sm:h-16 -mb-4 sm:-mb-5 drop-shadow-[0_10px_18px_rgba(0,0,0,0.75)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`brass-shackle-${id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#F5E5BD" />
                        <stop offset="48%" stopColor="#C9A45C" />
                        <stop offset="100%" stopColor="#7C5E26" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 28 70 L 28 40 C 28 18, 92 18, 92 40 L 92 70"
                      fill="none"
                      stroke={`url(#brass-shackle-${id})`}
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Circular Gold-Beveled Padlock Body Housing the De-Avila Crest */}
                  <div className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full p-1.5 sm:p-2 bg-gradient-to-br from-[#F5E3B8] via-[#C9A45C] to-[#7D5E26] shadow-[0_20px_60px_rgba(0,0,0,0.88),0_0_45px_rgba(59,130,246,0.22)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                    {/* Subtle Architectural Orbit Hairline */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2.5 rounded-full border border-dashed border-[#60A5FA]/35 animate-brass-orbit"
                    />
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0A101B] border-2 border-[#060A12]/50 sheen-sweep">
                      <DeAvilaCrest />
                    </div>
                  </div>
                </button>

                {/* "Open Door" Sign Directly Below */}
                <MagneticButton
                  type="button"
                  onClick={handleOpenSequence}
                  strength={0.28}
                  className="mt-5 sm:mt-7 group relative overflow-hidden inline-flex items-center gap-2.5 px-7 py-3 text-sm font-semibold tracking-wide bg-gradient-to-b from-[#DFC07A] to-[#B79144] text-[#070C15] rounded-lg shadow-[0_14px_35px_rgba(0,0,0,0.65)] border border-[#FFF2CE]/50 hover:from-[#EAD092] hover:to-[#C9A45C] transition-all duration-300 cursor-pointer sheen-sweep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA]"
                >
                  <LockOpen className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" aria-hidden="true" />
                  <span>Open Door</span>
                </MagneticButton>

                <p className="mt-3 text-[11px] sm:text-xs text-[#CBD5E1]/80 text-center max-w-xs">
                  {isLockedGate
                    ? 'Tap the crest padlock or Open Door to enter De-Avila Hotel'
                    : 'Click Open Door to unlock the residence alcove'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bidirectional Cue */}
      <div className="relative z-20 max-w-6xl mx-auto w-full flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs text-[#94A3B8] shrink-0">
        <span className="truncate">
          {isLockedGate
            ? 'Private access · Unlock the grand entrance doors above to enter.'
            : isEntrance
              ? 'Works both ways — scroll down through suites or jump to the bottom and reverse upward.'
              : 'Threshold reached — lock the doors above or travel back upward through the hotel.'}
        </span>

        {!isLockedGate && (
          <button
            type="button"
            onClick={onExploreDirection}
            className="group inline-flex items-center gap-1.5 text-[#DFC07A] hover:text-[#F3DFB0] transition-colors font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{isEntrance ? 'Scroll to Suites' : 'Scroll Upward'}</span>
            {isEntrance ? (
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
            ) : (
              <ArrowUp className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
