import { CONFIG, toArabicDigits } from '../../config/weddingConfig';

/**
 * January 2027 calendar math (RTL week: س ح ن ث ر خ ج — Saturday through Friday).
 * Jan 1, 2027 is Friday (column index 6 in Sat-start week).
 * Jan 10, 2027 is Sunday (circled in deep burgundy #3E1A22).
 */
const WEEKDAYS = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
const JAN_2027_CELLS: Array<number | null> = [
  null, null, null, null, null, null, 1,
  2, 3, 4, 5, 6, 7, 8,
  9, 10, 11, 12, 13, 14, 15,
  16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29,
  30, 31, null, null, null, null, null,
];

function FilmSprockets({ count, orientation }: { count: number; orientation: 'vertical' | 'horizontal' }) {
  return (
    <div
      aria-hidden="true"
      className={
        orientation === 'vertical'
          ? 'flex flex-col items-center justify-around py-3'
          : 'flex flex-row items-center justify-around px-2'
      }
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={
            orientation === 'vertical'
              ? 'block h-3.5 w-2.5 rounded-[2px] bg-[#FBF1E4]/85'
              : 'block h-2.5 w-3.5 rounded-[2px] bg-[#FBF1E4]/85'
          }
        />
      ))}
    </div>
  );
}

/**
 * Section 3 ("احفظوا التاريخ") matching Screenshot 1:
 * - Film strip with all 4 real couple photos (on top for mobile, on the side for desktop)
 * - Unboxed date + full January 2027 Arabic calendar grid sitting DIRECTLY on the section background
 *   with NO white card, NO border, NO corner ornaments, NO shadow — keeping ONLY the burgundy circle on day ١٠.
 */
export function SaveTheDateSection() {
  return (
    <section
      id="save-the-date"
      aria-labelledby="save-date-heading"
      className="paper-offwhite relative w-full overflow-hidden"
    >
      {/* Subtle bottom watercolor olive tree wash echoing Screenshot 1 */}
      <img
        src={CONFIG.assets.oliveBackdrop}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full object-cover object-bottom opacity-35 mix-blend-multiply"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FBF1E4] via-[#FBF1E4]/85 to-transparent"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center md:flex-row-reverse md:items-stretch md:justify-between">
        {/* ═══ Film Strip (Top on mobile, Left side on desktop matching Screenshot 1) ═══ */}
        <div className="w-full shrink-0 md:w-[270px] lg:w-[292px]">
          {/* Mobile: Sleek horizontal film strip (4 photos side-by-side / scrollable if narrow) */}
          <div className="mx-auto block w-full bg-[#3E1A22] px-2 py-1.5 shadow-[0_12px_28px_-12px_rgba(62,26,34,0.45)] md:hidden">
            <FilmSprockets count={12} orientation="horizontal" />
            <div className="my-2 grid grid-cols-4 gap-1.5">
              {CONFIG.filmStripPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-[3/4] overflow-hidden rounded-[2px] bg-[#240D13]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-1 pt-4 pb-1 text-center">
                    <p className="truncate text-[10px] leading-tight text-[#FBF1E4]">
                      {photo.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <FilmSprockets count={12} orientation="horizontal" />
          </div>

          {/* Desktop: Full-height vertical film strip with left & right sprocket holes */}
          <div className="hidden h-full grid-cols-[20px_1fr_20px] bg-[#3E1A22] px-1.5 py-2 shadow-[0_14px_34px_-12px_rgba(62,26,34,0.5)] md:grid">
            <FilmSprockets count={20} orientation="vertical" />
            <div className="flex flex-col justify-center gap-3 py-2">
              {CONFIG.filmStripPhotos.map((photo) => (
                <figure
                  key={photo.src}
                  className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[2px] bg-[#240D13]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/25 to-transparent px-2.5 pt-6 pb-1.5 text-[#FBF1E4]">
                    <span className="text-sm">{photo.title}</span>
                    <span className="text-xs text-[#FBF1E4]/85">{photo.subtitle}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <FilmSprockets count={20} orientation="vertical" />
          </div>
        </div>

        {/* ═══ Unboxed Date & January 2027 Calendar directly on background ═══ */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center md:py-20">
          <p className="scroll-line text-xl text-[#7D8263] sm:text-2xl">
            {CONFIG.copy.saveTheDateHeading}
          </p>

          <h2
            id="save-date-heading"
            className="scroll-line mt-2 text-3xl font-bold text-[#3E1A22] sm:text-4xl"
          >
            {CONFIG.dayName}
          </h2>

          <p className="scroll-line font-ruqaa my-3 text-7xl font-bold leading-none text-[#3E1A22] sm:text-8xl">
            {CONFIG.dayNumberAr}
          </p>

          <p className="scroll-line text-3xl font-bold text-[#3E1A22] sm:text-4xl">
            {CONFIG.monthName} {CONFIG.yearAr}
          </p>

          <p className="scroll-line mt-2 text-xl text-[#3E1A22]/85 sm:text-2xl">
            الساعة {CONFIG.timeLabelAr}
          </p>

          {/* Thin unboxed divider matching Screenshot 1 */}
          <span
            aria-hidden="true"
            className="scroll-line my-7 block h-px w-20 bg-[#C9A0A8]/80"
          />

          {/* Calendar Month Title */}
          <p className="scroll-line mb-5 text-2xl text-[#3E1A22]">
            {CONFIG.monthName} {CONFIG.yearAr}
          </p>

          {/* Full January 2027 Calendar Grid sitting directly on background */}
          <div className="scroll-line mx-auto w-full max-w-[330px] sm:max-w-[360px]" dir="rtl">
            <div className="mb-3 grid grid-cols-7 gap-y-2 text-center text-lg font-bold text-[#7D8263]">
              {WEEKDAYS.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-y-2.5 text-center text-lg text-[#3E1A22]">
              {JAN_2027_CELLS.map((day, idx) => {
                if (day === null) return <span key={`empty-${idx}`} />;
                const isWeddingDay = day === 10;
                return (
                  <span key={day} className="flex h-10 items-center justify-center">
                    {isWeddingDay ? (
                      <span
                        className="flex h-10 w-10 items-center justify-center rounded-full bg-[#3E1A22] font-bold text-[#FBF1E4] shadow-[0_4px_12px_rgba(62,26,34,0.38)] ring-2 ring-[#C9A0A8]/55 ring-offset-2 ring-offset-[#FBF1E4]"
                        aria-label="يوم الفرح: الأحد ١٠ يناير ٢٠٢٧"
                      >
                        {toArabicDigits(day)}
                      </span>
                    ) : (
                      <span>{toArabicDigits(day)}</span>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
