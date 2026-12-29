import { useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus } from 'lucide-react';
import { CONFIG } from '../../config/weddingConfig';
import { OrnateCorners } from './BotanicalDecor';

/**
 * RSVP Section matching the attached reference screenshot verbatim
 * (with couple names ندى ومحمد):
 * - Classic bordered card with delicate corner ornaments
 * - الاسم الكريم
 * - حالة الحضور (هكون معاكم بإذن الله / أعتذر بكل حب)
 * - عدد الأفراد (with - / + controls)
 * - كلمة حلوة للعروسين (اختياري)
 * - Pill button "إرسال التأكيد عبر واتساب"
 */
export function RsvpSection() {
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(2);
  const [wishMessage, setWishMessage] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState('');
  const [copied, setCopied] = useState(false);

  const formatGuestCount = (count: number) => {
    if (count === 1) return 'فرد واحد';
    if (count === 2) return 'فردين';
    return `${count} أفراد`;
  };

  const buildWhatsAppMessage = () => {
    const lines = [
      `تأكيد حضور فرح ${CONFIG.coupleTitleInvitation} 🤍`,
      `الاسم: ${guestName.trim()}`,
      `حالة الحضور: ${attendance === 'yes' ? 'هكون معاكم بإذن الله' : 'أعتذر بكل حب'}`,
    ];
    if (attendance === 'yes') {
      lines.push(`عدد الأفراد: ${formatGuestCount(guestCount)}`);
    }
    if (wishMessage.trim()) {
      lines.push(`رسالة للعروسين: ${wishMessage.trim()}`);
    }
    lines.push(`الموعد: ${CONFIG.weddingDayLabel}`);
    return lines.join('\n');
  };

  const openExternalWhatsApp = (url: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('من فضلك اكتب اسمك الكريم أولًا.');
      return;
    }

    setError('');
    const message = buildWhatsAppMessage();
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    setSubmittedText(message);
    setSubmittedUrl(waUrl);
    openExternalWhatsApp(waUrl);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API may be unavailable inside restricted iframes
    }
  };

  return (
    <section
      id="rsvp"
      aria-labelledby="rsvp-heading"
      className="paper-offwhite relative w-full overflow-hidden px-5 py-20 text-[#3E1A22] sm:px-10 sm:py-28"
    >

      <div className="scroll-line relative z-20 mx-auto max-w-[540px] rounded-[8px] border border-[#C9A45C]/40 bg-[#FFFDF9]/92 px-6 py-10 shadow-[0_20px_50px_-24px_rgba(62,26,34,0.28)] sm:px-10 sm:py-12">
        <OrnateCorners color="#B89B72" />

        {/* Header */}
        <div className="relative z-10 text-center">
          <h2 id="rsvp-heading" className="text-4xl font-bold text-[#3E1A22] sm:text-5xl">
            {CONFIG.copy.rsvpHeading}
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-lg leading-[1.9] text-[#5C4448] sm:text-xl">
            وجودكم هيفرحنا جداً.. يا ريت تأكدوا حضوركم عشان نجهز لاستقبالكم بأجمل شكل.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="relative z-10 mt-9 space-y-6 text-right">
          {/* 1. الاسم الكريم */}
          <div>
            <label
              htmlFor="rsvp-name"
              className="mb-2 block text-lg font-bold text-[#3E1A22]"
            >
              الاسم الكريم
            </label>
            <input
              id="rsvp-name"
              type="text"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                if (error) setError('');
              }}
              placeholder="مثال: أحمد محمود"
              autoComplete="name"
              className="min-h-[48px] w-full rounded-[6px] border border-[#D8CFC4] bg-[#F7F3EE]/80 px-4 py-3 text-lg text-[#3E1A22] placeholder:text-[#8E7D75] focus:border-[#3E1A22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A0A8]/40"
            />
            {error && (
              <p role="alert" className="font-num mt-2 text-sm font-medium text-[#8B1E2E]">
                {error}
              </p>
            )}
          </div>

          {/* 2. حالة الحضور */}
          <div>
            <span className="mb-2 block text-lg font-bold text-[#3E1A22]">حالة الحضور</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAttendance('yes')}
                aria-pressed={attendance === 'yes'}
                className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border px-3 py-2.5 text-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A22] ${
                  attendance === 'yes'
                    ? 'border-[#3E1A22] bg-[#3E1A22] text-[#FBF1E4] shadow-[0_6px_16px_-8px_rgba(62,26,34,0.65)]'
                    : 'border-[#D8CFC4] bg-[#F7F3EE]/80 text-[#3E1A22] hover:border-[#C9A0A8]'
                }`}
              >
                {attendance === 'yes' && <Check className="h-4 w-4 shrink-0" />}
                <span>هكون معاكم بإذن الله</span>
              </button>

              <button
                type="button"
                onClick={() => setAttendance('no')}
                aria-pressed={attendance === 'no'}
                className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] border px-3 py-2.5 text-lg transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A22] ${
                  attendance === 'no'
                    ? 'border-[#3E1A22] bg-[#3E1A22] text-[#FBF1E4] shadow-[0_6px_16px_-8px_rgba(62,26,34,0.65)]'
                    : 'border-[#D8CFC4] bg-[#F7F3EE]/80 text-[#3E1A22] hover:border-[#C9A0A8]'
                }`}
              >
                {attendance === 'no' && <Check className="h-4 w-4 shrink-0" />}
                <span>أعتذر بكل حب</span>
              </button>
            </div>
          </div>

          {/* 3. عدد الأفراد */}
          {attendance === 'yes' && (
            <div>
              <span className="mb-2 block text-lg font-bold text-[#3E1A22]">عدد الأفراد</span>
              <div className="flex min-h-[54px] items-center justify-between rounded-[6px] border border-[#D8CFC4] bg-[#F7F3EE]/80 px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                  aria-label="تقليل عدد الأفراد"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[5px] border border-[#D8CFC4]/90 bg-white text-[#3E1A22] transition-colors hover:bg-[#F1E8E2] focus-visible:outline-2 focus-visible:outline-[#3E1A22]"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <span className="flex items-baseline gap-1.5 text-[#3E1A22]" aria-live="polite">
                  <span className="font-num text-2xl font-bold">{guestCount}</span>
                  <span className="text-lg text-[#5C4448]">
                    {guestCount === 1 ? 'فرد' : guestCount === 2 ? 'فردين' : 'أفراد'}
                  </span>
                </span>

                <button
                  type="button"
                  onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                  aria-label="زيادة عدد الأفراد"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-[5px] border border-[#D8CFC4]/90 bg-white text-[#3E1A22] transition-colors hover:bg-[#F1E8E2] focus-visible:outline-2 focus-visible:outline-[#3E1A22]"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* 4. كلمة حلوة للعروسين (اختياري) */}
          <div>
            <label
              htmlFor="rsvp-wish"
              className="mb-2 block text-lg font-bold text-[#3E1A22]"
            >
              كلمة حلوة للعروسين{' '}
              <span className="text-base font-normal text-[#7D8263]">(اختياري)</span>
            </label>
            <textarea
              id="rsvp-wish"
              rows={3}
              value={wishMessage}
              onChange={(e) => setWishMessage(e.target.value)}
              placeholder={`اكتب تهنئتك ل${CONFIG.brideName} و${CONFIG.groomName}...`}
              className="w-full resize-none rounded-[6px] border border-[#D8CFC4] bg-[#F7F3EE]/80 px-4 py-3 text-lg leading-relaxed text-[#3E1A22] placeholder:text-[#8E7D75] focus:border-[#3E1A22] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C9A0A8]/40"
            />
          </div>

          {/* 5. Pill Submit Button */}
          <button
            type="submit"
            className="flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#3E1A22] px-6 py-3.5 text-2xl text-[#FBF1E4] shadow-[0_12px_26px_-12px_rgba(62,26,34,0.75)] transition-colors duration-200 hover:bg-[#52222D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E1A22]"
          >
            <MessageCircle className="h-5 w-5 shrink-0" />
            <span>إرسال التأكيد عبر واتساب</span>
          </button>

          {/* Inline confirmation after submit */}
          {submittedUrl && (
            <div className="pt-2 text-center">
              <p className="flex items-center justify-center gap-1.5 text-lg font-bold text-[#3E1A22]">
                <Check className="h-5 w-5 text-[#5E6348]" />
                <span>تم تجهيز رسالة التأكيد بنجاح</span>
              </p>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-num flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#5E6348] px-4 py-2 text-sm font-medium text-[#FBF1E4] transition-colors hover:bg-[#4B4F39]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>افتح واتساب</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="font-num flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border border-[#7D8263] bg-white px-4 py-2 text-sm font-medium text-[#3E1A22] transition-colors hover:bg-[#FBF1E4]"
                >
                  {copied ? <Check className="h-4 w-4 text-[#5E6348]" /> : <Copy className="h-4 w-4" />}
                  <span>{copied ? 'تم النسخ' : 'نسخ الرسالة'}</span>
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
