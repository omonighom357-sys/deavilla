import { useEffect, useRef, useState, MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Pause, Play } from 'lucide-react';
import { HOTEL_EXTERIOR_SRC, HOTEL_INFO, HOTEL_SPACES } from '../data/hotelData';
import { DeAvilaCrest } from './DeAvilaCrest';
import { ResilientImage } from './ResilientImage';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion } from '../hooks/useScrollMotion';

interface CinematicIntroVideoProps {
  onComplete: () => void;
}

const SLIDE_DURATION_MS = 2800;

const SHOWCASE_SLIDES = [
  {
    id: 'facade',
    image: HOTEL_EXTERIOR_SRC,
    kicker: 'Arrival Facade',
    title: 'De-Avila Hotel',
    detail: 'Black marble gatehouse, sapphire lighting & international flags',
  },
  ...HOTEL_SPACES.filter((s) => s.bookable).map((suite) => ({
    id: suite.id,
    image: suite.image,
    kicker: `${suite.code} · ${suite.category}`,
    title: suite.name,
    detail: suite.tagline,
  })),
];

export function CinematicIntroVideo({ onComplete }: CinematicIntroVideoProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const [entered, setEntered] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const completedRef = useRef(false);
  const elapsedRef = useRef(0);
  const totalDurationMs = SHOWCASE_SLIDES.length * SLIDE_DURATION_MS;

  const triggerExit = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, reducedMotion ? 120 : 800);
  };

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      setEntered(true);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  // Smooth 60fps Ken Burns reel progression using the real De-Avila exterior and 4 suite photos
  useEffect(() => {
    if (isPaused || exiting) return;

    let rafId: number | null = null;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;
      elapsedRef.current = Math.min(totalDurationMs, elapsedRef.current + dt);

      const overallRatio = elapsedRef.current / totalDurationMs;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${overallRatio.toFixed(4)})`;
      }

      const nextIndex = Math.min(
        SHOWCASE_SLIDES.length - 1,
        Math.floor(elapsedRef.current / SLIDE_DURATION_MS)
      );
      setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));

      if (elapsedRef.current >= totalDurationMs) {
        triggerExit();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isPaused, exiting, totalDurationMs]);

  const handleJumpToSlide = (idx: number) => {
    elapsedRef.current = idx * SLIDE_DURATION_MS;
    setActiveIndex(idx);
    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${(elapsedRef.current / totalDurationMs).toFixed(4)})`;
    }
  };

  const handleStageMouseMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reducedMotion || exiting || !frameRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const rotY = nx * 4;
    const rotX = -ny * 4;
    frameRef.current.style.transform = `perspective(1400px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  };

  const handleStageMouseLeave = () => {
    if (frameRef.current) {
      frameRef.current.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
    }
  };

  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  return (
    <section
      aria-label="De-Avila Hotel Private Showcase"
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      style={{
        opacity: exiting ? 0 : entered ? 1 : 0,
        transform: exiting
          ? 'scale(1.03)'
          : entered
            ? 'scale(1)'
            : 'scale(0.97)',
        transitionProperty: 'opacity, transform',
        transitionDuration: exiting ? '800ms' : '900ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className="fixed inset-0 z-50 h-[100dvh] w-full bg-[#060A12] text-[#F1F5F9] overflow-hidden flex flex-col justify-between py-4 sm:py-6 px-4 sm:px-8 lg:px-12 select-none"
    >
      {/* Ambient Sapphire & Champagne Radial Illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.18)_0%,rgba(6,10,18,0.92)_68%)] animate-ambient-breath"
      />

      {/* Top Editorial Crest Bar */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, -14px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 180ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 180ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between gap-4 shrink-0"
      >
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#C9A45C]/80 shrink-0 shadow-md">
            <DeAvilaCrest />
          </div>
          <div>
            <span className="block text-[11px] text-[#93C5FD] font-medium">
              Private Showcase
            </span>
            <span className="font-display text-lg sm:text-xl font-semibold text-[#F1F5F9] leading-none">
              {HOTEL_INFO.name}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            aria-label={isPaused ? 'Resume showcase' : 'Pause showcase'}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#0E1729]/85 text-[#E2E8F0] border border-white/15 rounded-md hover:border-[#60A5FA]/70 hover:text-[#93C5FD] transition-colors cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Play</span>
              </>
            ) : (
              <>
                <Pause className="w-3.5 h-3.5 text-[#93C5FD]" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>

          <MagneticButton
            type="button"
            onClick={triggerExit}
            className="group inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#C9A45C] text-[#070C15] rounded-md hover:bg-[#DFC07A] transition-colors cursor-pointer sheen-sweep relative overflow-hidden"
          >
            <span>Enter Hotel</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </MagneticButton>
        </div>
      </div>

      {/* Central Widescreen Architectural Film Frame */}
      <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center my-3 sm:my-5">
        <div
          ref={frameRef}
          style={{
            clipPath:
              entered && !exiting
                ? 'inset(0% 0% 0% 0% round 1rem)'
                : 'inset(10% 10% 10% 10% round 1rem)',
            opacity: entered && !exiting ? 1 : 0.25,
            transition:
              'clip-path 1100ms cubic-bezier(0.16, 1, 0.3, 1), opacity 850ms ease, transform 300ms ease-out',
          }}
          className="relative w-full max-w-4xl aspect-[16/10] max-h-[70dvh] rounded-2xl overflow-hidden border border-[#60A5FA]/35 bg-[#0A101B] shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_60px_rgba(59,130,246,0.16)] will-change-transform"
        >
          {/* Crossfading Ken Burns Architectural Layers */}
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0'
                }`}
              >
                <div
                  className={`w-full h-full ${
                    isActive && !reducedMotion && !isPaused ? 'animate-cinema-drift' : ''
                  }`}
                >
                  <ResilientImage
                    src={slide.image}
                    alt={`${slide.title} — ${slide.detail}`}
                    title={slide.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Measured Contrast Scrim & Fine Frame Border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#060A12]/88 via-[#060A12]/18 to-[#060A12]/35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 z-[2] rounded-xl border border-[#C9A45C]/22"
          />

          {/* Bottom Caption, Slide Dots & Playback Hairline */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 z-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-4">
              <div key={currentSlide.id} className="animate-metric-swap">
                <p className="text-xs font-medium text-[#93C5FD]">
                  {currentSlide.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-semibold text-[#F1F5F9] mt-0.5">
                  {currentSlide.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#CBD5E1]/85 mt-1 max-w-lg">
                  {currentSlide.detail}
                </p>
              </div>

              {/* Direct Slide Selector */}
              <div className="flex items-center gap-2 shrink-0">
                {SHOWCASE_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => handleJumpToSlide(idx)}
                    aria-label={`View ${slide.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-7 bg-[#C9A45C]'
                        : 'w-2 bg-white/30 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* 60fps Sapphire-to-Champagne Playback Timeline */}
            <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressRef}
                style={{ transform: 'scaleX(0)' }}
                className="origin-left w-full h-full bg-gradient-to-r from-[#3B82F6] via-[#93C5FD] to-[#C9A45C] will-change-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Whisper Cue */}
      <div
        style={{
          opacity: entered && !exiting ? 1 : 0,
          transform: entered && !exiting ? 'translate3d(0, 0, 0)' : 'translate3d(0, 10px, 0)',
          transition: 'opacity 750ms cubic-bezier(0.16,1,0.3,1) 300ms, transform 750ms cubic-bezier(0.16,1,0.3,1) 300ms',
        }}
        className="relative z-20 max-w-6xl mx-auto w-full flex items-center justify-between text-[11px] sm:text-xs text-[#94A3B8] shrink-0"
      >
        <span>Architectural preview — the residence opens automatically as the reel concludes.</span>
        <span className="hidden sm:inline font-mono-tabular text-[#DFC07A]/85">
          {activeIndex + 1} / {SHOWCASE_SLIDES.length}
        </span>
      </div>
    </section>
  );
}
