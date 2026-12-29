import { CONFIG } from '../../config/weddingConfig';
import { OrnamentalRule } from './BotanicalDecor';

function EveningGownIllustration() {
  return (
    <svg
      viewBox="0 0 96 144"
      fill="none"
      className="mx-auto h-30 w-22 text-[#3E1A22] sm:h-34 sm:w-26"
      aria-hidden="true"
    >
      <path
        d="M36 22 C36 16 42 14 48 18 C54 14 60 16 60 22 L57 48 C53 51 43 51 39 48 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#C9A0A8"
        fillOpacity="0.16"
      />
      <path d="M38 16 L36 6 M58 16 L60 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M38.5 48 C45 52 51 52 57.5 48" stroke="#7D8263" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M39 49 C29 74 20 104 16 130 C32 136 64 136 80 130 C76 104 67 74 57 49"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#C9A0A8"
        fillOpacity="0.12"
      />
      <path d="M44 53 C39 82 35 108 33 132" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
      <path d="M48 53 C48 84 48 110 48 134" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M52 53 C57 82 61 108 63 132" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />
    </svg>
  );
}

function ClassicSuitIllustration() {
  return (
    <svg
      viewBox="0 0 96 144"
      fill="none"
      className="mx-auto h-30 w-22 text-[#3E1A22] sm:h-34 sm:w-26"
      aria-hidden="true"
    >
      <path
        d="M22 30 L38 18 L48 22 L58 18 L74 30 L80 86 L68 88 L66 56 L62 128 L50 130 L48 88 L46 130 L34 128 L30 56 L28 88 L16 86 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        fill="#7D8263"
        fillOpacity="0.14"
      />
      <path d="M38 18 L48 50 L58 18" stroke="currentColor" strokeWidth="1.4" fill="#FBF1E4" />
      <path d="M38 18 L34 38 L48 52 M58 18 L62 38 L48 52" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path
        d="M42 26 L48 29 L42 32 Z M54 26 L48 29 L54 32 Z"
        fill="#3E1A22"
        stroke="#3E1A22"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="48" cy="60" r="1.6" fill="currentColor" />
      <circle cx="48" cy="70" r="1.6" fill="currentColor" />
      <path d="M55 40 L63 40 L62 36 L58 38 Z" fill="#C9A0A8" />
    </svg>
  );
}

/**
 * Unboxed Dress Code Section: text, line illustrations, and palette swatches
 * sit directly on the open off-white background with NO cards or borders.
 */
export function DressCodeSection() {
  return (
    <section
      id="dress-code"
      aria-labelledby="dress-code-heading"
      className="paper-offwhite relative w-full overflow-hidden px-6 py-20 text-[#3E1A22] sm:px-12 sm:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 id="dress-code-heading" className="scroll-line text-4xl font-bold text-[#3E1A22] sm:text-5xl">
            {CONFIG.copy.dressCodeHeading}
          </h2>
          <p className="scroll-line mt-2 text-2xl text-[#7D8263] sm:text-3xl">
            {CONFIG.copy.dressCodeSubtitle}
          </p>
          <OrnamentalRule color="#7D8263" accent="#C9A0A8" className="scroll-line mt-4" />
        </div>

        {/* Open two-column editorial layout — zero boxes or frames */}
        <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 sm:gap-10">
          <div className="scroll-line text-center">
            <EveningGownIllustration />
            <h3 className="mt-4 text-3xl font-bold text-[#3E1A22]">
              {CONFIG.copy.ladiesLabel}
            </h3>
            <p className="mt-3 text-xl leading-[1.95] text-[#3E1A22]/90">
              {CONFIG.copy.ladiesBody}
            </p>
          </div>

          <div className="scroll-line text-center">
            <ClassicSuitIllustration />
            <h3 className="mt-4 text-3xl font-bold text-[#3E1A22]">
              {CONFIG.copy.gentsLabel}
            </h3>
            <p className="mt-3 text-xl leading-[1.95] text-[#3E1A22]/90">
              {CONFIG.copy.gentsBody}
            </p>
          </div>
        </div>

        {/* Recommended Palette Swatches directly on background */}
        <div className="scroll-line mt-14 text-center">
          <p className="mb-5 text-xl text-[#7D8263]">الألوان المقترحة</p>
          <div className="flex flex-wrap items-start justify-center gap-5 sm:gap-7">
            {CONFIG.dressCodeColors.map((swatch) => (
              <div key={swatch.hex} className="flex w-18 flex-col items-center gap-2">
                <span
                  className="block h-12 w-12 rounded-full border-2 border-[#FBF1E4] shadow-[0_4px_12px_rgba(62,26,34,0.22),0_0_0_1px_rgba(62,26,34,0.16)] sm:h-14 sm:w-14"
                  style={{ backgroundColor: swatch.hex }}
                  aria-label={swatch.name}
                />
                <span className="text-sm text-[#3E1A22]/85">{swatch.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
