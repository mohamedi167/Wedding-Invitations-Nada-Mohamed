import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Fingerprint } from 'lucide-react';
import { CONFIG } from '../../config/weddingConfig';
import { OrnateCorners } from './BotanicalDecor';

interface EnvelopeGateProps {
  onFirstTouch: () => void;
  onOpened: () => void;
}

/**
 * Stage 2 — Sunset-lit olive envelope gate locked by a golden fingerprint wax seal.
 * Scrolling is strictly disabled until the guest taps the fingerprint; upon touch,
 * a golden scan line sweeps the print, the seal unlocks, the olive flap opens in 3D,
 * and the invitation card rises to reveal the full wedding site.
 */
export function EnvelopeGate({ onFirstTouch, onOpened }: EnvelopeGateProps) {
  const [phase, setPhase] = useState<'locked' | 'scanning' | 'opening'>('locked');
  const rootRef = useRef<HTMLDivElement>(null);
  const sealBtnRef = useRef<HTMLButtonElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.env-entrance', {
        opacity: 0,
        y: 22,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
      });
      if (sealBtnRef.current) {
        gsap.fromTo(
          sealBtnRef.current,
          { scale: 0.72, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.95, delay: 0.3, ease: 'back.out(1.5)' }
        );
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Extra safeguard blocking wheel/touchmove on the gate screen
  useEffect(() => {
    const blockScroll = (e: Event) => e.preventDefault();
    const el = rootRef.current;
    if (!el) return;
    el.addEventListener('wheel', blockScroll, { passive: false });
    el.addEventListener('touchmove', blockScroll, { passive: false });
    return () => {
      el.removeEventListener('wheel', blockScroll);
      el.removeEventListener('touchmove', blockScroll);
    };
  }, []);

  const handleFingerprintPress = () => {
    if (phase !== 'locked') return;
    onFirstTouch();
    setPhase('scanning');

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onOpened();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened();
      },
    });

    // 1. Hold briefly during golden fingerprint scan sweep
    tl.to({}, { duration: 0.72 })
      .call(() => setPhase('opening'))
      .to(hintRef.current, { opacity: 0, y: 10, duration: 0.24, ease: 'power2.in' })
      // 2. Seal dissolves & turns smoothly
      .to(
        sealBtnRef.current,
        {
          scale: 0.35,
          rotate: 160,
          opacity: 0,
          duration: 0.52,
          ease: 'power3.in',
        },
        '-=0.1'
      )
      // 3. Olive flap rotates backward in 3D perspective
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.78,
          ease: 'power2.inOut',
        },
        '-=0.18'
      )
      .set(flapRef.current, { zIndex: 5 })
      // 4. Ornate card rises smoothly out of the envelope
      .to(
        cardRef.current,
        {
          y: -152,
          scale: 1.04,
          duration: 0.85,
          ease: 'power3.out',
        },
        '-=0.32'
      )
      // 5. Fade into the full invitation
      .to(
        envelopeRef.current,
        {
          opacity: 0,
          scale: 1.08,
          y: 26,
          duration: 0.52,
          ease: 'power2.inOut',
        },
        '+=0.15'
      )
      .to(
        rootRef.current,
        {
          opacity: 0,
          duration: 0.34,
          ease: 'power2.out',
        },
        '-=0.34'
      );
  };

  return (
    <section
      ref={rootRef}
      aria-label="بوابة البصمة لفتح الدعوة"
      className="paper-offwhite relative flex h-[100dvh] w-full touch-none flex-col items-center justify-center overflow-hidden px-12 py-10 sm:px-20"
    >
      {/* Warm golden-hour sunset sun orb glow from top horizon */}
      <div
        aria-hidden="true"
        className="animate-sun-breathe pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 198, 132, 0.52) 0%, rgba(235, 138, 102, 0.24) 48%, transparent 74%)',
        }}
      />

      {/* Soft watercolor olive landscape blended in warm sunset haze */}
      <img
        src={CONFIG.assets.oliveBackdrop}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFE5C4]/40 via-[#FBF1E4]/45 to-[#EED9C4]/65"
      />

      {/* Invitation whisper floating cleanly above envelope (no names before opening) */}
      <div className="env-entrance relative z-25 mb-9 text-center">
        <p className="text-xl tracking-wide text-[#7D8263] sm:text-2xl">دعوة خاصة</p>
        <h1 className="mt-1 text-4xl font-bold text-[#3E1A22] sm:text-5xl">
          لحفل زفاف
        </h1>
      </div>

      {/* 3D Olive Envelope — strictly pure, locked by golden fingerprint seal */}
      <div
        ref={envelopeRef}
        className="env-entrance perspective-1200 relative z-25 mx-auto w-full max-w-[336px] sm:max-w-[392px]"
      >
        <div className="relative aspect-[1.46/1] w-full select-none">
          {/* Envelope Back Interior */}
          <div className="absolute inset-0 rounded-[8px] bg-[#5E6348] shadow-[0_26px_58px_-14px_rgba(62,26,34,0.48)]" />

          {/* Inner Ornate Invitation Card (glides up after fingerprint scan) */}
          <div
            ref={cardRef}
            className="paper-offwhite absolute inset-x-4 top-3 bottom-3 z-10 flex flex-col items-center justify-center rounded-[4px] border border-[#C9A45C]/65 px-5 text-center shadow-[0_8px_24px_rgba(62,26,34,0.2)]"
          >
            <OrnateCorners color="#C9A45C" />
            <p className="text-sm text-[#7D8263] sm:text-base">{CONFIG.copy.invitationHeading}</p>
            <p className="mt-2 text-2xl text-[#3E1A22]" aria-hidden="true">♥</p>
            <span className="font-num mt-1 text-xs font-medium tracking-wide text-[#3E1A22]/75">
              {CONFIG.dayName} · {CONFIG.dayNumber} {CONFIG.monthName} {CONFIG.year}
            </span>
          </div>

          {/* Left Envelope Fold */}
          <div
            className="envelope-olive pointer-events-none absolute inset-0 z-20 rounded-[8px]"
            style={{ clipPath: 'polygon(0 0, 52% 52%, 0 100%)' }}
          />
          {/* Right Envelope Fold */}
          <div
            className="envelope-olive pointer-events-none absolute inset-0 z-20 rounded-[8px] brightness-95"
            style={{ clipPath: 'polygon(100% 0, 48% 52%, 100% 100%)' }}
          />
          {/* Bottom Envelope Pocket Fold */}
          <div
            className="envelope-olive pointer-events-none absolute inset-0 z-25 rounded-b-[8px] brightness-105"
            style={{
              clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)',
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.12)',
            }}
          />

          {/* Delicate gold fold seams */}
          <svg
            viewBox="0 0 360 246"
            className="pointer-events-none absolute inset-0 z-25 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M0,246 L180,108 L360,246" stroke="#F3D999" strokeOpacity="0.34" strokeWidth="1" fill="none" />
          </svg>

          {/* Animated Top Triangular Flap */}
          <div
            ref={flapRef}
            className="transform-style-3d pointer-events-none absolute inset-x-0 top-0 z-30 h-[58%] origin-top"
            style={{ willChange: 'transform' }}
          >
            <div
              className="envelope-olive absolute inset-0 rounded-t-[8px] brightness-[0.98]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                backfaceVisibility: 'hidden',
                filter: 'drop-shadow(0 6px 12px rgba(42,22,18,0.24))',
              }}
            >
              <svg
                viewBox="0 0 360 143"
                className="h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4,2 L180,137 L356,2"
                  stroke="#F3D999"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                  fill="none"
                />
              </svg>
            </div>
            <div
              className="absolute inset-0 rounded-t-[8px] bg-[#EADFCF]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                transform: 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
              }}
            />
          </div>

          {/* Interactive Fingerprint Wax Seal — ONLY way to open envelope & unlock scroll */}
          <button
            ref={sealBtnRef}
            type="button"
            onClick={handleFingerprintPress}
            disabled={phase !== 'locked'}
            aria-label="المس البصمة لفتح الدعوة"
            className="animate-seal-pulse absolute top-[54%] left-1/2 z-40 flex h-[90px] w-[90px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-[#F4C488]/80 bg-[#3E1A22] transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E1A22] active:scale-95 sm:h-[98px] sm:w-[98px]"
            style={{
              backgroundImage:
                'radial-gradient(circle at 32% 28%, #6D2F3B 0%, #3E1A22 60%, #240C12 100%)',
            }}
          >
            {/* Outer embossed gold ring */}
            <span
              aria-hidden="true"
              className="absolute inset-[5px] rounded-full border border-[#F3D999]/50"
            />
            {/* Fingerprint icon */}
            <Fingerprint
              className={`relative z-10 h-12 w-12 transition-colors duration-300 sm:h-13 sm:w-13 ${
                phase === 'scanning' ? 'text-[#FFE5A8]' : 'text-[#F3D999]'
              }`}
              strokeWidth={1.6}
            />
            {/* Golden light scan line sweeping vertically on press */}
            {phase === 'scanning' && (
              <span
                aria-hidden="true"
                className="animate-fp-scan pointer-events-none absolute inset-x-3 top-1/2 z-20 h-[3px] -translate-y-1/2 rounded-full bg-[#FFE8B6] shadow-[0_0_12px_3px_rgba(255,212,132,0.95)]"
              />
            )}
          </button>
        </div>
      </div>

      {/* Hidden visual prompt ref kept empty for clean minimal fingerprint gate */}
      <span ref={hintRef} className="sr-only" aria-live="polite">
        {phase === 'scanning' ? 'جاري فتح الدعوة...' : ''}
      </span>
    </section>
  );
}
