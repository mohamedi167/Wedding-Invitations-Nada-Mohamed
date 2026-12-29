import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CakeSlice,
  DoorOpen,
  Moon,
  Music,
  PartyPopper,
  ScrollText,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { CONFIG, ScheduleEvent } from '../../config/weddingConfig';
import { OrnamentalRule } from './BotanicalDecor';

gsap.registerPlugin(ScrollTrigger);

function EventIcon({ icon }: { icon: ScheduleEvent['icon'] }) {
  const cls = 'h-4 w-4 sm:h-5 sm:w-5';
  switch (icon) {
    case 'door':
      return <DoorOpen className={cls} strokeWidth={1.7} />;
    case 'scroll':
      return <ScrollText className={cls} strokeWidth={1.7} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case 'music':
      return <Music className={cls} strokeWidth={1.7} />;
    case 'utensils':
      return <Utensils className={cls} strokeWidth={1.7} />;
    case 'cake':
      return <CakeSlice className={cls} strokeWidth={1.7} />;
    case 'party':
      return <PartyPopper className={cls} strokeWidth={1.7} />;
    case 'moon':
      return <Moon className={cls} strokeWidth={1.7} />;
  }
}

/**
 * Multi-petal rose blossom that blooms outward from the wavy vine branch on scroll.
 */
function BloomingRoseNode({ index }: { index: number }) {
  const palettes = [
    { outer: '#6E2634', mid: '#A8485A', inner: '#E8BAC0', core: '#FFF0DC' },
    { outer: '#B46450', mid: '#DE9070', inner: '#F6C29C', core: '#FFF4E4' },
    { outer: '#8C4E5D', mid: '#C88D9A', inner: '#F0CFD5', core: '#FFF5F0' },
  ];
  const p = palettes[index % palettes.length];
  const gid = `br-${index}`;

  return (
    <svg viewBox="-32 -32 64 64" className="h-14 w-14 overflow-visible sm:h-16 sm:w-16" aria-hidden="true">
      <defs>
        <radialGradient id={gid} cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor={p.core} />
          <stop offset="48%" stopColor={p.inner} />
          <stop offset="82%" stopColor={p.mid} />
          <stop offset="100%" stopColor={p.outer} />
        </radialGradient>
      </defs>
      {/* Twin green sepals/leaves sprouting beneath the bloom */}
      <ellipse cx="-16" cy="8" rx="11" ry="4.6" transform="rotate(-28 -16 8)" fill="#6C7750" />
      <ellipse cx="16" cy="8" rx="11" ry="4.6" transform="rotate(28 16 8)" fill="#7D875E" />
      {/* Outer lush petals */}
      {[0, 72, 144, 216, 288].map((deg) => (
        <ellipse
          key={`bo-${deg}`}
          cx="0"
          cy="-11"
          rx="10"
          ry="12"
          transform={`rotate(${deg})`}
          fill={p.outer}
        />
      ))}
      {/* Inner cupped petals */}
      {[36, 108, 180, 252, 324].map((deg) => (
        <ellipse
          key={`bi-${deg}`}
          cx="0"
          cy="-7"
          rx="8"
          ry="9"
          transform={`rotate(${deg})`}
          fill={`url(#${gid})`}
        />
      ))}
      {/* Soft luminous rose heart */}
      <circle cx="0" cy="0" r="6" fill={p.mid} />
      <path
        d="M-3,-1 C-1.5,-4.5 3.5,-4 3.8,-0.5 C4,2.8 0,4.8 -2.8,3"
        stroke={p.core}
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/**
 * Section 6 — Wavy Rose Vine Schedule ("برنامج الفرح"):
 * As the guest scrolls down the sinuous S-curve olive stem, the branch draws itself,
 * roses bloom out at each stop, and the event time + description reveal beside each flower.
 */
export function ScheduleTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const vinePathRef = useRef<SVGPathElement>(null);

  const stepHeight = 148;
  const totalHeight = CONFIG.schedule.length * stepHeight + 70;
  const centerX = 160;
  const amplitude = 54;

  // Build exact coordinates for each event node & the smooth wavy cubic Bezier vine
  const { vineD, nodes } = useMemo(() => {
    const pts = CONFIG.schedule.map((_, idx) => {
      const y = 66 + idx * stepHeight;
      const side = idx % 2 === 0 ? 1 : -1;
      const x = centerX + side * amplitude;
      return { x, y, side };
    });

    let d = `M ${centerX},0 C ${centerX},30 ${pts[0].x},${pts[0].y - 42} ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const midY = (p0.y + p1.y) / 2;
      d += ` C ${p0.x},${midY + 8} ${p1.x},${midY - 8} ${p1.x},${p1.y}`;
    }
    const last = pts[pts.length - 1];
    d += ` C ${last.x},${last.y + 42} ${centerX},${totalHeight - 24} ${centerX},${totalHeight}`;

    return { vineD: d, nodes: pts };
  }, [totalHeight]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const path = vinePathRef.current;
      if (path) {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 68%',
            end: 'bottom 68%',
            scrub: 0.55,
          },
        });
      }

      // Bloom each rose outward from the branch & reveal its time/event text
      const stops = gsap.utils.toArray<HTMLElement>('.vine-stop');
      stops.forEach((stop, i) => {
        const bloom = stop.querySelector('.bloom-flower');
        const label = stop.querySelector('.bloom-label');
        const sideDir = i % 2 === 0 ? -1 : 1;

        if (bloom) {
          gsap.fromTo(
            bloom,
            { scale: 0, rotate: -48, opacity: 0 },
            {
              scale: 1,
              rotate: 0,
              opacity: 1,
              duration: 0.65,
              ease: 'back.out(1.7)',
              scrollTrigger: {
                trigger: stop,
                start: 'top 74%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }

        if (label) {
          gsap.fromTo(
            label,
            { opacity: 0, x: sideDir * 24, y: 10 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: stop,
                start: 'top 73%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [vineD]);

  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="surface-burgundy relative w-full overflow-hidden px-10 py-20 text-[#F8F5EF] sm:px-16 sm:py-24"
    >
      {/* Warm sunset glow behind the blooming rose branch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 75% 70% at 50% 0%, rgba(244, 162, 97, 0.28) 0%, rgba(201, 122, 108, 0.14) 45%, transparent 78%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="inv-reveal text-center">
          <h2 id="schedule-heading" className="text-4xl font-bold text-[#FBF1E4] sm:text-5xl">
            {CONFIG.copy.scheduleHeading}
          </h2>
          <OrnamentalRule color="#F4C488" accent="#E8BAC0" className="mt-4" />
        </div>

        {/* Wavy Vine Container */}
        <div
          ref={containerRef}
          className="relative mx-auto mt-12 w-full max-w-[360px] sm:max-w-[520px]"
          style={{ height: `${totalHeight}px` }}
        >
          {/* Underlying faint guide stem + active scroll-drawn olive & gold stem */}
          <svg
            viewBox={`0 0 320 ${totalHeight}`}
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {/* Subtle base shadow stem */}
            <path
              d={vineD}
              stroke="rgba(232, 186, 192, 0.2)"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
            />
            {/* Active scroll-drawn wavy rose vine */}
            <path
              ref={vinePathRef}
              d={vineD}
              stroke="#97A474"
              strokeWidth="4.2"
              strokeLinecap="round"
              fill="none"
              style={{ filter: 'drop-shadow(0 0 8px rgba(244, 196, 136, 0.45))' }}
            />
          </svg>

          {/* Blooming roses and event descriptions anchored exactly to each curve vertex */}
          {CONFIG.schedule.map((item, idx) => {
            const node = nodes[idx];
            const xPct = (node.x / 320) * 100;
            const textOnLeft = node.side > 0; // Rose on right -> text on left (and vice versa)

            return (
              <div
                key={`${item.time}-${item.title}`}
                className="vine-stop absolute inset-x-0"
                style={{ top: `${node.y - 32}px`, height: '64px' }}
              >
                {/* Blooming Rose right on the wavy branch */}
                <div
                  className="bloom-flower absolute top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]"
                  style={{ left: `${xPct}%` }}
                >
                  <BloomingRoseNode index={idx} />
                </div>

                {/* Event description revealed alongside the flower */}
                <div
                  className={`bloom-label absolute top-1/2 z-10 w-[56%] -translate-y-1/2 sm:w-[46%] ${
                    textOnLeft ? 'left-0 pl-1 text-left' : 'right-0 pr-1 text-right'
                  }`}
                >
                  <div
                    className={`inline-flex items-center gap-2 ${
                      textOnLeft ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4C488]/55 bg-[#2B1117]/80 text-[#FFE0A6]">
                      <EventIcon icon={item.icon} />
                    </span>
                    <span
                      className="font-num text-base font-bold tracking-wide text-[#F4C488] sm:text-lg"
                      dir="ltr"
                    >
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-1 text-2xl leading-snug text-[#FBF1E4] sm:text-3xl">
                    {item.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
