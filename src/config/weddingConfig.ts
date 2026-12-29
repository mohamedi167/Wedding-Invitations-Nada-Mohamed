import venuePhotoImg from '../assets/images/venue_four_seasons_1798584026127.jpg';
import oliveBackdropImg from '../assets/images/olive_floral_backdrop_1798584027083.jpg';
import waxSealCutoutImg from '../assets/images/wax_seal_cutout.png';
import bouquetCutoutImg from '../assets/images/bouquet_only_cutout.png';

/**
 * ============================================================
 * CONFIG — كل بيانات ومواعيد وصور دعوة الفرح في مكان واحد سهل التعديل
 * ============================================================
 */

export interface ScheduleEvent {
  time: string;
  title: string;
  icon: 'door' | 'scroll' | 'sparkles' | 'music' | 'utensils' | 'cake' | 'party' | 'moon';
}

export interface PaletteColor {
  hex: string;
  name: string;
}

export interface PhotoItem {
  src: string;
  title: string;
  subtitle: string;
  alt: string;
}

/** Convert Western digits to Arabic-Indic numerals (٠١٢٣٤٥٦٧٨٩) */
export function toArabicDigits(value: string | number): string {
  const map = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

export const CONFIG = {
  // أسماء العروسين (تظهر داخل الدعوة فقط)
  groomName: 'محمد',
  brideName: 'ندى',
  coupleTitleVinyl: '',
  coupleTitleInvitation: 'ندى ومحمد',
  monogram: 'ن م',
  monogramLetters: 'ن م',

  // التاريخ والتوقيت (توقيت القاهرة UTC+2 في يناير)
  dayName: 'الأحد',
  dayNumber: '10',
  dayNumberAr: '١٠',
  monthName: 'يناير',
  year: '2027',
  yearAr: '٢٠٢٧',
  timeLabel: '7 مساءً',
  timeLabelAr: '٧ مساءً',
  weddingDayLabel: 'الأحد ١٠ يناير ٢٠٢٧ · الساعة ٧ مساءً',
  weddingIsoCairo: '2027-01-10T19:00:00+02:00',
  weddingEndIsoCairo: '2027-01-11T00:00:00+02:00',

  // المكان واللوكيشن
  venueTitle: 'مكان الفرح',
  venueName: 'فندق فور سيزونز الإسكندرية، سان ستيفانو',
  venueShort: 'فندق فور سيزونز الإسكندرية',
  mapsUrl: 'https://maps.app.goo.gl/jcvvrbKfiXdAmgrbA',

  // رقم واتساب تأكيد الحضور
  whatsappDisplay: '+201278338518',
  whatsappNumber: '201278338518',

  // الهوية اللونية
  colors: {
    burgundy: '#3E1A22',
    olive: '#7D8263',
    offwhite: '#F8F5EF',
    blush: '#C9A0A8',
  },

  // صور شريط الفيلم (قسم "احفظوا التاريخ")
  filmStripPhotos: [
    {
      src: '/assets/aistudio/_____photography_4813b18e.jpeg',
      title: 'محمد',
      subtitle: 'العريس',
      alt: 'صورة محمد العريس',
    },
    {
      src: '/assets/aistudio/_______4__c6857220.jpeg',
      title: 'ندى',
      subtitle: 'العروسة',
      alt: 'صورة ندى العروسة',
    },
    {
      src: '/assets/aistudio/______photoart__photo_16712ba5.jpeg',
      title: 'ضحكة دائمة',
      subtitle: 'العريس',
      alt: 'صورة محمد العريس بضحكة دافئة',
    },
    {
      src: '/assets/aistudio/_____c866bdf3.jpeg',
      title: 'روح هادية',
      subtitle: 'العروسة',
      alt: 'صورة ندى العروسة',
    },
  ] as PhotoItem[],

  // صور البولارويد الأربعة (قسم "بداية حكايتنا" — من اليمين لليسار)
  polaroidPhotos: [
    {
      src: '/assets/aistudio/Ayaa_Ashraf_0238c5f5.jpeg',
      title: 'أحلى بداية',
      subtitle: 'ندى',
      alt: 'ندى في لحظة هادئة بالكافيه',
    },
    {
      src: '/assets/aistudio/_______5__63604048.jpeg',
      title: 'خطوة بخطوة',
      subtitle: 'محمد',
      alt: 'محمد أمام الجسر المضيء ليلًا',
    },
    {
      src: '/assets/aistudio/Ayaa_Ashraf__1__d615810d.jpeg',
      title: 'فرحة عيوننا',
      subtitle: 'ندى',
      alt: 'ندى على البحر ليلًا',
    },
    {
      src: '/assets/aistudio/_______6__eb4b1084.jpeg',
      title: 'مع بعض دائماً',
      subtitle: 'محمد',
      alt: 'محمد بابتسامة في سهرة مسائية',
    },
  ] as PhotoItem[],

  // برنامج الفرح (8 فقرات بأيقونات خطية)
  schedule: [
    { time: '7:00', title: 'استقبال المعازيم', icon: 'door' },
    { time: '7:45', title: 'كتب الكتاب', icon: 'scroll' },
    { time: '8:30', title: 'دخلة العروسين', icon: 'sparkles' },
    { time: '9:00', title: 'أول رقصة', icon: 'music' },
    { time: '9:30', title: 'العشا', icon: 'utensils' },
    { time: '10:30', title: 'تقطيع التورتة', icon: 'cake' },
    { time: '11:00', title: 'السهرة والاحتفال', icon: 'party' },
    { time: '12:00', title: 'ختام الفرح', icon: 'moon' },
  ] as ScheduleEvent[],

  // ألوان الدريس كود
  dressCodeColors: [
    { hex: '#3E1A22', name: 'عنابي غامق' },
    { hex: '#7D8263', name: 'زيتي' },
    { hex: '#C9A0A8', name: 'وردي هادي' },
    { hex: '#1E2A3A', name: 'كحلي' },
    { hex: '#3C3F44', name: 'رمادي غامق' },
  ] as PaletteColor[],

  // النصوص الأساسية
  copy: {
    introSkip: 'تخطي',
    envelopeHint: 'المس البصمة لفتح الدعوة',
    invitationHeading: 'يشرفنا دعوتكم لحضور حفل زفاف',
    saveTheDateHeading: 'احفظوا التاريخ',
    storyHeading: 'بداية حكايتنا',
    storyBody:
      'في لحظات بتحلى أكتر بوجود الناس اللي بنحبهم، ومستنيينكم تشاركونا أول يوم في حكايتنا.',
    mapButton: 'افتح اللوكيشن',
    scheduleHeading: 'برنامج الفرح',
    dressCodeHeading: 'الدريس كود',
    dressCodeSubtitle: 'سهرة رسمية شتوي',
    ladiesLabel: 'البنات:',
    ladiesBody:
      'فستان سواريه طويل أو ميدي، بألوان الزيتي أو العنابي أو الوردي الهادي. ويا ريت نسيب الأبيض والأوف وايت للعروسة.',
    gentsLabel: 'الرجالة:',
    gentsBody:
      'بدلة كاملة كحلي أو رمادي غامق أو أسود، قميص أبيض، وكرافتة أو بابيون عنابي أو زيتي، وجزمة كلاسيك.',
    countdownHeading: 'باقي على ليلتنا المنتظرة',
    countdownLocationLine: 'الساعة ٧ مساءً بتوقيت القاهرة · فندق فور سيزونز الإسكندرية',
    addToCalendarButton: 'أضف الموعد للتقويم',
    rsvpHeading: 'تأكيد الحضور',
    rsvpSubtitle: 'وجودكم يسعدنا — أكد حضورك في ثوانٍ عبر واتساب',
    closingMessage: 'بكل الحب، ندى ومحمد',
    backToEnvelope: 'العودة للظرف',
  },

  // الصوت الافتراضي المرفق
  defaultAudioUrl: '/assets/aistudio/WhatsApp_Audio_2026-12-29_at_11.51.06_PM_9344323a.mpeg',

  // الصور الثابتة والأصول البصرية
  assets: {
    venuePhoto: venuePhotoImg,
    coupleOne: '/assets/aistudio/Ayaa_Ashraf_0238c5f5.jpeg',
    coupleTwo: '/assets/aistudio/_______5__63604048.jpeg',
    oliveBackdrop: oliveBackdropImg,
    waxSealCutout: waxSealCutoutImg,
    bouquetCutout: bouquetCutoutImg,
  },
};

// Alias kept for compatibility with the untouched 3D Vinyl Intro component
export const weddingConfig = CONFIG;
