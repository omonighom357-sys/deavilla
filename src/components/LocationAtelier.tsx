import { useState, useRef, FormEvent } from 'react';
import { Globe2, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { HOTEL_EXTERIOR_SRC, HOTEL_INFO } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';
import { AnimatedText } from './AnimatedText';
import { MagneticButton } from './MagneticButton';
import { usePrefersReducedMotion, useScrollCSSVars } from '../hooks/useScrollMotion';

export function LocationAtelier() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  useScrollCSSVars(sectionRef, true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setError('Please enter your name and phone number or email.');
      return;
    }
    if (contact.trim().length < 6) {
      setError('Please enter a valid phone number or email address.');
      return;
    }
    setError('');
    const code = `DA-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  return (
    <section
      ref={sectionRef}
      id="location"
      className="w-full bg-[#F1F5F9] text-[#0A101B] py-20 lg:py-28 px-4 sm:px-8 lg:px-12 border-b border-[#0F172A]/10 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: De-Avila Hotel Exterior Photography */}
          <RevealOnScroll
            variant="clip-left"
            durationMs={960}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div className="group relative rounded-2xl overflow-hidden border border-[#0F172A]/10 bg-[#0D1626] aspect-[4/3] lg:h-full min-h-[400px] shadow-[0_22px_55px_rgba(10,16,27,0.14)]">
              <div
                className="w-full h-full will-change-transform"
                style={{
                  transform: reducedMotion
                    ? undefined
                    : 'translate3d(0, calc(var(--scroll-center, 0) * -18px), 0) scale(1.07)',
                }}
              >
                <div className="w-full h-full animate-ken-burns">
                  <ResilientImage
                    src={HOTEL_EXTERIOR_SRC}
                    alt="De-Avila Hotel exterior with black marble pillars, sapphire lighting, and international flagpoles"
                    title="De-Avila Hotel Residence"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#060A12]/88 via-[#060A12]/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-6 left-6 right-6 text-[#F1F5F9]">
                <span className="block text-xs text-[#93C5FD] font-medium">
                  Flagship Residence · Gated Arrival
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold mt-1">
                  {HOTEL_INFO.name}
                </h2>
                <p className="text-xs text-[#CBD5E1] mt-1">
                  Black marble gatehouse · Sapphire roofline lighting · 24/7 security
                </p>
              </div>
            </div>
          </RevealOnScroll>

          {/* Right: Arrival Information & Concierge Desk */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div>
              <RevealOnScroll variant="fade-right" durationMs={700}>
                <p className="text-xs text-[#1D4ED8] font-medium tracking-wide">
                  Arrival &amp; Concierge
                </p>
              </RevealOnScroll>

              <AnimatedText
                as="h2"
                text="Private gated hospitality welcoming local and international guests."
                className="font-display font-semibold tracking-tight text-[#0A101B] mt-2 leading-[1.08]"
                style={{ fontSize: 'clamp(2rem, 3.4vw, 3rem)', textWrap: 'balance' }}
                staggerMs={38}
              />

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-[#0F172A]/10">
                <RevealOnScroll variant="fade-up" delayMs={60} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#475569]">
                      <Globe2
                        className="w-3.5 h-3.5 text-[#1D4ED8] transition-transform duration-300 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                      <span>Hospitality</span>
                    </div>
                    <p className="text-sm font-medium text-[#0A101B] mt-1">
                      International &amp; Executive Stays
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={140} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#475569]">
                      <Clock
                        className="w-3.5 h-3.5 text-[#1D4ED8] transition-transform duration-300 group-hover:rotate-12"
                        aria-hidden="true"
                      />
                      <span>Check-in / Out</span>
                    </div>
                    <p className="font-mono-tabular text-sm font-medium text-[#0A101B] mt-1">
                      {HOTEL_INFO.checkIn} / {HOTEL_INFO.checkOut}
                    </p>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll variant="fade-up" delayMs={220} durationMs={720}>
                  <div className="group">
                    <div className="flex items-center gap-1.5 text-xs text-[#475569]">
                      <ShieldCheck
                        className="w-3.5 h-3.5 text-[#1D4ED8] transition-transform duration-300 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span>Compound</span>
                    </div>
                    <p className="text-sm font-medium text-[#0A101B] mt-1">
                      24/7 Gated Security &amp; Power
                    </p>
                  </div>
                </RevealOnScroll>
              </div>
            </div>

            {/* Direct Concierge Desk Form */}
            <RevealOnScroll variant="scale-reveal" delayMs={160} durationMs={860}>
              <div className="bg-white border border-[#0F172A]/10 rounded-xl p-6 sm:p-7 shadow-[0_14px_35px_rgba(10,16,27,0.06)] transition-shadow duration-500 hover:shadow-[0_20px_48px_rgba(10,16,27,0.09)]">
                {submittedRef ? (
                  <div className="py-6 space-y-3 animate-metric-swap">
                    <div className="flex items-center gap-2.5 text-[#0A101B]">
                      <CheckCircle2 className="w-5 h-5 text-[#15803D]" aria-hidden="true" />
                      <h3 className="font-display text-2xl font-semibold">
                        Concierge Request Received
                      </h3>
                    </div>
                    <p className="text-sm text-[#334155]">
                      Reference{' '}
                      <span className="font-mono-tabular font-semibold text-[#0A101B]">
                        {submittedRef}
                      </span>{' '}
                      has been logged for {name}. The De-Avila Hotel front desk will share directions and follow up via {contact}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setName('');
                        setContact('');
                        setMessage('');
                      }}
                      className="mt-2 px-4 py-2 text-xs font-medium bg-[#0A101B] text-[#F1F5F9] rounded-md hover:bg-[#16233A] transition-all duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-[#0A101B]">
                        Message the Front Desk
                      </h3>
                      <span className="text-xs text-[#64748B]">Directions &amp; inquiries</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label
                          htmlFor="concierge-name"
                          className="block text-xs font-medium text-[#334155] mb-1"
                        >
                          Your Name
                        </label>
                        <input
                          id="concierge-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Chinedu Okafor"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#0F172A]/15 rounded-lg text-[#0A101B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-all duration-200"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="concierge-contact"
                          className="block text-xs font-medium text-[#334155] mb-1"
                        >
                          Phone or Email
                        </label>
                        <input
                          id="concierge-contact"
                          type="text"
                          value={contact}
                          onChange={(e) => setContact(e.target.value)}
                          placeholder="+234 800 ... or email"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#0F172A]/15 rounded-lg text-[#0A101B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-all duration-200"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="concierge-note"
                        className="block text-xs font-medium text-[#334155] mb-1"
                      >
                        Inquiry or Arrival Details
                      </label>
                      <textarea
                        id="concierge-note"
                        rows={2}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Request pin directions, early check-in, corporate rates, or airport pickup..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] border border-[#0F172A]/15 rounded-lg text-[#0A101B] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1D4ED8] focus:bg-white transition-all duration-200 resize-none"
                      />
                    </div>

                    {error && (
                      <p className="text-xs font-medium text-[#991B1B] animate-metric-swap" role="alert">
                        {error}
                      </p>
                    )}

                    <MagneticButton
                      type="submit"
                      className="relative overflow-hidden sheen-sweep w-full sm:w-auto px-6 py-2.5 text-xs font-semibold bg-[#0A101B] text-[#F1F5F9] rounded-lg hover:bg-[#1D4ED8] transition-colors duration-200 active:scale-[0.98] cursor-pointer"
                    >
                      Send Concierge Inquiry
                    </MagneticButton>
                  </form>
                )}
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
