import { useEffect, useState } from 'react';
import { CalendarPlus } from 'lucide-react';
import { CONFIG, toArabicDigits } from '../../config/weddingConfig';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  reached: boolean;
}

function getCountdown(targetIso: string): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, reached: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, reached: false };
}

function pad2(n: number) {
  return String(n).padStart(2, '0');
}

function downloadWeddingIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mohamed and Alaa Wedding//AR',
    'BEGIN:VEVENT',
    'DTSTART:20270110T170000Z',
    'DTEND:20270110T220000Z',
    `SUMMARY:حفل زفاف ${CONFIG.coupleTitleInvitation}`,
    `DESCRIPTION:${CONFIG.copy.invitationHeading} ${CONFIG.coupleTitleInvitation}`,
    `LOCATION:${CONFIG.venueName}`,
    `URL:${CONFIG.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'wedding-nada-mohamed.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Unboxed Countdown Section matching screenshot 3:
 * Large Arabic-Indic numbers sitting DIRECTLY on the deep burgundy background
 * with NO boxes, NO borders, NO shadows — in one horizontal row on mobile & desktop,
 * plus the working "أضف الموعد للتقويم" button.
 */
export function CountdownSection() {
  const [time, setTime] = useState<CountdownParts>(() => getCountdown(CONFIG.weddingIsoCairo));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(getCountdown(CONFIG.weddingIsoCairo));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = [
    { value: toArabicDigits(pad2(time.days)), label: 'يوم' },
    { value: toArabicDigits(pad2(time.hours)), label: 'ساعة' },
    { value: toArabicDigits(pad2(time.minutes)), label: 'دقيقة' },
    { value: toArabicDigits(pad2(time.seconds)), label: 'ثانية' },
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="surface-burgundy relative w-full overflow-hidden px-5 py-24 text-center text-[#FBF1E4] sm:px-10 sm:py-28"
    >

      <div className="relative z-20 mx-auto max-w-2xl">
        <p className="scroll-line text-xl text-[#E8D5C8] sm:text-2xl">
          {CONFIG.copy.countdownHeading}
        </p>

        <h2
          id="countdown-heading"
          className="scroll-line mt-2 text-4xl font-bold text-[#FBF1E4] sm:text-5xl"
        >
          {CONFIG.dayName} {CONFIG.dayNumberAr} {CONFIG.monthName} {CONFIG.yearAr}
        </h2>

        {time.reached ? (
          <p className="scroll-line mt-10 text-3xl text-[#F4C488]">ألف مبروك! يوم فرحنا جه</p>
        ) : (
          <div
            className="scroll-line mt-12 grid grid-cols-4 items-center gap-3 sm:mt-14 sm:gap-8"
            dir="rtl"
          >
            {units.map((u) => (
              <div key={u.label} className="flex flex-col items-center">
                <span className="font-ruqaa text-5xl font-bold leading-none text-[#FBF1E4] sm:text-6xl md:text-7xl">
                  {u.value}
                </span>
                <span className="mt-3 text-lg text-[#E5CFD4] sm:text-xl">{u.label}</span>
              </div>
            ))}
          </div>
        )}

        <p className="scroll-line mt-12 text-lg text-[#FBF1E4]/90 sm:text-xl">
          {CONFIG.copy.countdownLocationLine}
        </p>

        <div className="scroll-line mt-6">
          <button
            type="button"
            onClick={downloadWeddingIcs}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full border border-[#FBF1E4]/55 bg-transparent px-7 py-2.5 text-xl text-[#FBF1E4] transition-colors duration-200 hover:bg-[#FBF1E4]/14 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4C488]"
          >
            <CalendarPlus className="h-5 w-5 shrink-0" strokeWidth={1.7} />
            <span>{CONFIG.copy.addToCalendarButton}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
