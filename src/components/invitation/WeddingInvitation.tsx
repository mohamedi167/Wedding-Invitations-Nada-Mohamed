import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin } from 'lucide-react';
import { CONFIG } from '../../config/weddingConfig';
import { CurvedWave, OrnamentalRule } from './BotanicalDecor';
import { FloatingPetals } from './FloatingPetals';
import { SaveTheDateSection } from './SaveTheDateSection';
import { ScheduleTimeline } from './ScheduleTimeline';
import { DressCodeSection } from './DressCodeSection';
import { CountdownSection } from './CountdownSection';
import { RsvpSection } from './RsvpSection';
import { VenueGraphic } from './VenueGraphic';

gsap.registerPlugin(ScrollTrigger);

interface WeddingInvitationProps {
  onBackToEnvelope: () => void;
}

const POLAROID_TILTS = [
  'rotate-[3deg]',
  '-rotate-[2deg]',
  'rotate-[2deg]',
  '-rotate-[3deg]',
];

/**
 * Unboxed classic-romantic Arabic RTL wedding invitation for محمد و آلاء:
 * - Warm golden-hour sunset lighting + drifting burgundy/blush petals
 * - Photorealistic corner bouquets matching screenshots (clear of mobile text)
 * - Unboxed text directly on page backgrounds (no white cards/boxes around text)
 * - Film strip + unboxed January 2027 calendar with burgundy circle on day ١٠
 * - 4 real-photo Polaroids with masking tape in "بداية حكايتنا"
 * - Unboxed single-row countdown with "أضف الموعد للتقويم"
 * - Wavy blooming rose vine schedule
 */
export function WeddingInvitation({ onBackToEnvelope }: WeddingInvitationProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // Gentle hero entrance
      gsap.from('.hero-inv-item', {
        opacity: 0,
        y: 22,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
      });

      // Line-by-line smooth fade + upward glide on scroll across all sections
      gsap.utils.toArray<HTMLElement>('section, footer').forEach((section) => {
        const lines = section.querySelectorAll<HTMLElement>('.scroll-line');
        if (lines.length === 0) return;
        gsap.from(lines, {
          opacity: 0,
          y: 22,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      });

      // Polaroids dropping sequentially like laid gently on a table
      const polaroids = gsap.utils.toArray<HTMLElement>('.polaroid-drop');
      if (polaroids.length > 0) {
        gsap.from(polaroids, {
          y: -36,
          scale: 1.06,
          opacity: 0,
          duration: 0.78,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: polaroids[0].parentElement,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <main ref={rootRef} className="relative w-full overflow-x-hidden bg-[#FBF1E4] text-[#3E1A22]">
      {/* Soft drifting burgundy & blush rose petals matching the screenshots */}
      <FloatingPetals />

      {/* ═══════════════════════════════════════════════════════
          SECTION 2 — Hero Invitation Heading (directly on bg)
      ═══════════════════════════════════════════════════════ */}
      <section
        aria-label="دعوة الزفاف"
        className="paper-offwhite relative flex min-h-[74dvh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center sm:px-12"
      >
        {/* Warm golden-hour sunset sun halo */}
        <div
          aria-hidden="true"
          className="animate-sun-breathe pointer-events-none absolute -top-28 left-1/2 h-[320px] w-[520px] -translate-x-1/2 rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 198, 132, 0.46) 0%, rgba(235, 138, 102, 0.2) 50%, transparent 76%)',
          }}
        />

        <div className="relative z-20 mx-auto max-w-xl">
          <div className="hero-inv-item mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#F4C488]/75 bg-[#3E1A22] shadow-[0_14px_30px_-10px_rgba(62,26,34,0.45)] sm:h-22 sm:w-22">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFE0A6]/45 text-2xl font-bold text-[#F3D999] sm:h-18 sm:w-18 sm:text-3xl">
              {CONFIG.monogram}
            </span>
          </div>

          <p className="hero-inv-item text-2xl leading-[1.7] text-[#7D8263] sm:text-3xl">
            {CONFIG.copy.invitationHeading}
          </p>

          <h1 className="hero-inv-item mt-4 text-5xl font-bold leading-[1.25] text-[#3E1A22] sm:text-6xl">
            {CONFIG.groomName}{' '}
            <span className="mx-1 text-4xl font-normal text-[#C9A0A8] sm:text-5xl">و</span>{' '}
            {CONFIG.brideName}
          </h1>

          <OrnamentalRule color="#7D8263" accent="#C9A0A8" className="hero-inv-item mt-7" />

          <p className="hero-inv-item mt-5 text-xl text-[#3E1A22]/85 sm:text-2xl">
            {CONFIG.weddingDayLabel}
          </p>
        </div>
      </section>

      {/* Subtle hairline wave separating Hero & Save The Date */}
      <div className="h-px w-full bg-[#C9A0A8]/30" aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 3 — Film Strip + Unboxed Date & Calendar
          (Matches Screenshot 1; mobile: film strip top, date below)
      ═══════════════════════════════════════════════════════ */}
      <SaveTheDateSection />

      {/* Subtle divider */}
      <div className="h-px w-full bg-[#C9A0A8]/30" aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 4 — "بداية حكايتنا" + 4 Polaroids with Tape
          (Matches Screenshot 2)
      ═══════════════════════════════════════════════════════ */}
      <section
        id="story"
        aria-labelledby="story-heading"
        className="paper-offwhite relative w-full overflow-hidden px-5 py-24 text-center sm:px-10 sm:py-28"
      >

        <div className="relative z-20 mx-auto max-w-5xl">
          <h2 id="story-heading" className="scroll-line text-4xl font-bold text-[#3E1A22] sm:text-5xl">
            {CONFIG.copy.storyHeading}
          </h2>
          <p className="scroll-line mx-auto mt-5 max-w-2xl text-xl leading-[1.9] text-[#3E1A22]/90 sm:text-2xl">
            {CONFIG.copy.storyBody}
          </p>

          {/* 4 Polaroid photos with translucent masking tape strip at top */}
          <div className="mt-14 grid grid-cols-2 items-start justify-center gap-5 sm:gap-7 md:grid-cols-4">
            {CONFIG.polaroidPhotos.map((photo, idx) => (
              <figure
                key={photo.src}
                className={`polaroid-drop relative mx-auto w-full max-w-[235px] bg-[#FFFDF9] p-2.5 pb-6 shadow-[0_14px_30px_-14px_rgba(62,26,34,0.34)] sm:p-3 sm:pb-7 ${POLAROID_TILTS[idx % POLAROID_TILTS.length]}`}
              >
                {/* Translucent blush masking tape strip */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 h-4 w-12 -translate-x-1/2 rounded-[1px] bg-[#E5CFD4]/75 shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
                />
                <div className="aspect-[4/4.6] w-full overflow-hidden bg-[#EDE3DA]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3 text-center">
                  <p className="text-lg font-bold leading-snug text-[#3E1A22] sm:text-xl">
                    {photo.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[#7D8263]">{photo.subtitle}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CurvedWave topColor="#FBF1E4" bottomColor="#3E1A22" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 8 (placed right after "بداية حكايتنا" like Screenshot 3)
          Unboxed Countdown + "أضف الموعد للتقويم"
      ═══════════════════════════════════════════════════════ */}
      <CountdownSection />

      <CurvedWave topColor="#3E1A22" bottomColor="#FBF1E4" flip />

      {/* ═══════════════════════════════════════════════════════
          SECTION 5 — Venue ("مكان الفرح") + Map Button
      ═══════════════════════════════════════════════════════ */}
      <section
        id="venue"
        aria-labelledby="venue-heading"
        className="paper-offwhite relative w-full overflow-hidden px-6 py-20 text-center sm:px-10 sm:py-24"
      >
        <div className="relative z-20 mx-auto max-w-xl">
          <h2 id="venue-heading" className="scroll-line text-4xl font-bold text-[#3E1A22] sm:text-5xl">
            {CONFIG.venueTitle}
          </h2>
          <OrnamentalRule color="#7D8263" accent="#C9A0A8" className="scroll-line mt-4" />
          <p className="scroll-line mt-4 text-2xl leading-[1.6] text-[#3E1A22] sm:text-3xl">
            {CONFIG.venueName}
          </p>

          {/* Bespoke architectural building graphic (no photo) */}
          <div className="scroll-line mx-auto mt-8">
            <VenueGraphic />
          </div>

          <div className="scroll-line mt-8">
            <a
              href={CONFIG.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#7D8263] px-8 py-3.5 text-2xl text-[#FBF1E4] shadow-[0_12px_26px_-12px_rgba(94,99,72,0.7)] transition-colors duration-200 hover:bg-[#5E6348] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A22]"
            >
              <MapPin className="h-5 w-5 shrink-0" />
              <span>{CONFIG.copy.mapButton}</span>
            </a>
          </div>
        </div>
      </section>

      <CurvedWave topColor="#FBF1E4" bottomColor="#3E1A22" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 6 — Wavy Blooming Rose Vine Schedule
      ═══════════════════════════════════════════════════════ */}
      <ScheduleTimeline />

      <CurvedWave topColor="#3E1A22" bottomColor="#FBF1E4" flip />

      {/* ═══════════════════════════════════════════════════════
          SECTION 7 — Unboxed Dress Code ("سهرة رسمية شتوي")
      ═══════════════════════════════════════════════════════ */}
      <DressCodeSection />

      {/* Thin hairline divider separating Dress Code and RSVP on cream bg */}
      <div className="mx-auto h-px max-w-xs bg-[#C9A0A8]/45" aria-hidden="true" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 9 — Unboxed RSVP ("تأكيد الحضور" via WhatsApp)
      ═══════════════════════════════════════════════════════ */}
      <RsvpSection />

      <CurvedWave topColor="#FBF1E4" bottomColor="#3E1A22" />

      {/* ═══════════════════════════════════════════════════════
          SECTION 10 — Closing + Return to Locked Envelope
      ═══════════════════════════════════════════════════════ */}
      <footer
        aria-label="خاتمة الدعوة"
        className="surface-burgundy relative w-full overflow-hidden px-6 py-20 text-center text-[#FBF1E4] sm:px-10 sm:py-24"
      >

        <div className="relative z-20 mx-auto max-w-md">
          <div className="scroll-line mx-auto mb-6 flex h-18 w-18 items-center justify-center rounded-full border border-[#F4C488]/60 bg-[#2B1117]/75">
            <span className="text-2xl font-bold text-[#F3D999]">{CONFIG.monogram}</span>
          </div>

          <p className="scroll-line text-4xl font-bold leading-[1.45] text-[#FBF1E4] sm:text-5xl">
            {CONFIG.copy.closingMessage}
          </p>

          <OrnamentalRule color="#F4C488" accent="#E8BAC0" className="scroll-line my-6" />

          <button
            type="button"
            onClick={onBackToEnvelope}
            className="scroll-line inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#F4C488]/70 bg-transparent px-7 py-3 text-xl text-[#FBF1E4] transition-colors duration-200 hover:bg-[#F4C488]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C488]"
          >
            <Mail className="h-5 w-5 shrink-0 text-[#F4C488]" />
            <span>{CONFIG.copy.backToEnvelope}</span>
          </button>
        </div>
      </footer>
    </main>
  );
}
