import { RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface AudioControlBarProps {
  isMuted: boolean;
  onToggleMute: () => void;
  onReplayIntro: () => void;
  showReplay: boolean;
}

/**
 * Minimal top-corner control bar containing only mute/unmute and replay intro.
 * The audio upload / "تغيير الصوت" button has been removed per request.
 */
export function AudioControlBar({
  isMuted,
  onToggleMute,
  onReplayIntro,
  showReplay,
}: AudioControlBarProps) {
  return (
    <div className="fixed top-4 right-4 z-55 flex items-center gap-2">
      <button
        type="button"
        onClick={onToggleMute}
        title={isMuted ? 'تشغيل الموسيقى' : 'كتم الموسيقى'}
        aria-label={isMuted ? 'تشغيل الموسيقى' : 'كتم الموسيقى'}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/55 bg-[#2A070A]/80 text-[#F3D999] shadow-lg transition-colors duration-200 hover:bg-[#4A0D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C987] cursor-pointer"
      >
        {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
      </button>

      {showReplay && (
        <button
          type="button"
          onClick={onReplayIntro}
          title="إعادة المقدمة"
          aria-label="إعادة المقدمة"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C9A45C]/55 bg-[#2A070A]/80 text-[#F3D999] shadow-lg transition-colors duration-200 hover:bg-[#4A0D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E6C987] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
