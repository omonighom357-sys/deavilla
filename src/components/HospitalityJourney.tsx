import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HotelJourneyChapter } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

interface HospitalityJourneyProps {
  chapter: HotelJourneyChapter;
  reversedLayout?: boolean;
  onInspectSuite: (suiteId: string) => void;
}

export function HospitalityJourney({
  chapter,
  reversedLayout = false,
  onInspectSuite,
}: HospitalityJourneyProps) {
  const [activeStep, setActiveStep] = useState<number>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-number'));
            if (!Number.isNaN(idx)) {
              setActiveStep(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.1,
      }
    );

    stepRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const currentStepData =
    chapter.steps.find((s) => s.stepNumber === activeStep) ?? chapter.steps[0];

  const imageScale = 1.07 + (activeStep - 1) * 0.028;
  const progressRatio = activeStep / chapter.steps.length;

  return (
    <section
      ref={sectionRef}
      id={chapter.id}
      className="relative w-full bg-[#0A101B] text-[#F1F5F9] py-24 lg:py-32 px-4 sm:px-8 lg:px-12 border-b border-white/10 overflow-x-clip"
    >
      {/* Parallax Ambient Sapphire Illumination */}
      <div
        aria-hidden="true"
        style={{
          transform: reducedMotion
            ? undefined
            : 'translate3d(0, calc(var(--scroll-center, 0) * 48px), 0)',
        }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(59,130,246,0.12),transparent_55%)] will-change-transform"
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Suite Visual Stage */}
          <div
            className={`lg:col-span-5 lg:sticky lg:top-24 ${
              reversedLayout ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <RevealOnScroll
              variant={reversedLayout ? 'clip-right' : 'clip-left'}
              durationMs={960}
            >
              <div className="group relative rounded-2xl overflow-hidden border border-[#60A5FA]/28 bg-[#111C30] aspect-[3/4] max-h-[590px] w-full shadow-[0_24px_64px_rgba(0,0,0,0.65)]">
                <div
                  className="w-full h-full will-change-transform"
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : 'translate3d(0, calc(var(--scroll-center, 0) * -18px), 0)',
                  }}
                >
                  <div
                    className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                    style={{ transform: `scale(${imageScale})` }}
                  >
                    <ResilientImage
                      src={chapter.image}
                      alt={chapter.headline}
                      title={chapter.kicker}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                {/* Stage Progress Hairline Across Top Edge */}
                <div
                  aria-hidden="true"
                  style={{ transform: `scaleX(${progressRatio})` }}
                  className="origin-left absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#3B82F6] via-[#93C5FD] to-[#C9A45C] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] z-10 pointer-events-none"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                <div className="absolute bottom-0 inset-x-0 p-6 flex items-end justify-between gap-4">
                  <div key={currentStepData.stepNumber} className="animate-metric-swap">
                    <span className="block text-xs text-[#93C5FD] font-medium">
                      Stage 0{currentStepData.stepNumber} · {currentStepData.metricLabel}
                    </span>
                    <span className="font-display text-2xl font-semibold text-[#F1F5F9] mt-0.5 block">
                      {currentStepData.metricValue}
                    </span>
                  </div>

                  <MagneticButton
                    type="button"
                    onClick={() => onInspectSuite(chapter.suiteId)}
                    className="group/btn inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#F1F5F9] text-[#0A101B] rounded-md hover:bg-[#C9A45C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book This Suite</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </MagneticButton>
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* 4-Step Editorial Sequence */}
          <div
            className={`lg:col-span-7 ${
              reversedLayout ? 'lg:order-1' : 'lg:order-2'
            }`}
          >
            <div className="pb-8 border-b border-white/10">
              <RevealOnScroll
                variant={reversedLayout ? 'fade-left' : 'fade-right'}
                durationMs={700}
              >
                <p className="text-xs text-[#93C5FD] font-medium tracking-wide">
                  {chapter.kicker}
                </p>
              </RevealOnScroll>

              <AnimatedText
                as="h2"
                text={chapter.headline}
                className="font-display font-semibold tracking-tight text-[#F1F5F9] mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.5vw, 3.1rem)', textWrap: 'balance' }}
                staggerMs={38}
              />

              <RevealOnScroll variant="fade-up" delayMs={160} durationMs={760}>
                <p className="text-sm text-[#CBD5E1]/80 mt-3 max-w-xl">
                  {chapter.directionNote}
                </p>
              </RevealOnScroll>
            </div>

            <div className="relative pl-6 sm:pl-8">
              <div
                aria-hidden="true"
                className="absolute left-0 top-10 bottom-10 w-px bg-white/12"
              />
              <div
                aria-hidden="true"
                style={{ transform: `scaleY(${progressRatio})` }}
                className="origin-top absolute left-0 top-10 bottom-10 w-px bg-gradient-to-b from-[#3B82F6] to-[#C9A45C] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-10 bottom-10 w-px overflow-visible"
              >
                <div
                  style={{
                    transform: `translate3d(0, ${(progressRatio * 100).toFixed(2)}%, 0)`,
                  }}
                  className="relative w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
                >
                  <span className="absolute -top-1 -left-[3.5px] w-2 h-2 rounded-full bg-[#93C5FD] shadow-[0_0_12px_rgba(96,165,250,0.95)]" />
                </div>
              </div>

              <div className="divide-y divide-white/10">
                {chapter.steps.map((step, index) => {
                  const isActive = step.stepNumber === activeStep;
                  return (
                    <RevealOnScroll
                      key={step.stepNumber}
                      variant={reversedLayout ? 'fade-left' : 'fade-right'}
                      delayMs={index * 65}
                      durationMs={740}
                    >
                      <button
                        ref={(el) => {
                          stepRefs.current[index] = el;
                        }}
                        data-step-number={step.stepNumber}
                        type="button"
                        onClick={() => setActiveStep(step.stepNumber)}
                        className={`w-full text-left py-8 sm:py-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer flex items-start gap-5 sm:gap-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60A5FA] ${
                          isActive
                            ? 'opacity-100 translate-x-1.5'
                            : 'opacity-45 hover:opacity-80 hover:translate-x-0.5'
                        }`}
                      >
                        <span
                          className={`font-mono-tabular text-sm font-medium w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-1 border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                            isActive
                              ? 'bg-[#C9A45C] text-[#070C15] border-[#C9A45C] scale-110 shadow-[0_0_22px_rgba(201,164,92,0.42)]'
                              : 'bg-transparent text-[#CBD5E1] border-white/25'
                          }`}
                        >
                          {step.stepNumber}
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#F1F5F9] transition-colors duration-300">
                              {step.title}
                            </h3>
                            <span
                              className={`font-mono-tabular text-xs transition-all duration-300 ${
                                isActive ? 'text-[#DFC07A] scale-105' : 'text-[#93C5FD]/75'
                              }`}
                            >
                              {step.metricValue}
                            </span>
                          </div>
                          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#CBD5E1]/85 max-w-xl">
                            {step.detail}
                          </p>
                        </div>
                      </button>
                    </RevealOnScroll>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
