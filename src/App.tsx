/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { VinylIntro } from './components/intro/VinylIntro';
import { EnvelopeGate } from './components/invitation/EnvelopeGate';
import { WeddingInvitation } from './components/invitation/WeddingInvitation';
import { AudioControlBar } from './components/invitation/AudioControlBar';
import { weddingConfig } from './config/weddingConfig';

type AppStage = 'welcome' | 'intro' | 'envelope' | 'invitation';

export default function App() {
  const [stage, setStage] = useState<AppStage>('welcome');
  const [replayKey, setReplayKey] = useState(0);

  // Built-in wedding audio soundtrack
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const tryStartAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = isMuted;
    if (audio.paused && !isMuted) {
      audio.play().catch(() => {
        // Browser blocked autoplay until first interaction
      });
    }
  }, [isMuted]);

  useEffect(() => {
    const audio = audioRef.current;
    if (audio && !audio.src) {
      audio.src = weddingConfig.defaultAudioUrl;
      audio.loop = true;
      audio.volume = 0.85;
    }
    tryStartAudio();

    // Mobile browsers only allow sound on the *end* of a tap (touchend / pointerup / click)
    const events = ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'] as const;
    const onGesture = () => tryStartAudio();
    events.forEach((e) => window.addEventListener(e, onGesture, { capture: true, passive: true }));
    return () => {
      events.forEach((e) => window.removeEventListener(e, onGesture, { capture: true }));
    };
  }, [tryStartAudio]);

  // Lock vertical scrolling until the user taps the fingerprint and opens the envelope
  useEffect(() => {
    const locked = stage !== 'invitation';
    document.documentElement.style.overflowY = locked ? 'hidden' : 'auto';
    document.body.style.overflowY = locked ? 'hidden' : 'auto';
    if (locked) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return () => {
      document.documentElement.style.overflowY = 'auto';
      document.body.style.overflowY = 'auto';
    };
  }, [stage]);

  const [isOpening, setIsOpening] = useState(false);

  // The tap on this button is what lets the browser play the music
  const handleOpenInvitation = () => {
    if (audioRef.current) audioRef.current.currentTime = 0;
    tryStartAudio();
    // Let the rubber bounce finish before the intro starts
    setIsOpening(true);
    window.setTimeout(() => {
      setIsOpening(false);
      setStage('intro');
    }, 700);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = nextMuted;
    if (!nextMuted && audio.paused) {
      audio.play().catch(() => {});
    }
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setStage('intro');
    setReplayKey((k) => k + 1);
    tryStartAudio();
  };

  return (
    <div dir="rtl" className="surface-burgundy relative min-h-screen w-full overflow-x-hidden">
      {/* Subtle golden-hour sunset lighting wash across the entire site */}
      <div
        aria-hidden="true"
        className="sunset-glow-overlay pointer-events-none fixed inset-0 z-40"
      />

      {/* Built-in wedding audio soundtrack */}
      <audio
        ref={audioRef}
        src={weddingConfig.defaultAudioUrl}
        loop
        preload="auto"
        className="hidden"
      />

      {/* Minimal corner mute + replay bar (no upload button) */}
      <AudioControlBar
        isMuted={isMuted}
        onToggleMute={handleToggleMute}
        onReplayIntro={handleReplayIntro}
        showReplay={stage === 'invitation'}
      />

      {/* Stage 3: Full-page classic-romantic wedding invitation */}
      {stage === 'invitation' && (
        <WeddingInvitation
          onBackToEnvelope={() => {
            setStage('envelope');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      )}

      {/* Stage 2: Dedicated sunset-lit olive envelope gate locked by fingerprint scan */}
      {stage === 'envelope' && (
        <EnvelopeGate
          onFirstTouch={tryStartAudio}
          onOpened={() => {
            setStage('invitation');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
        />
      )}

      {/* Stage 0: welcome screen with a single glass button */}
      {stage === 'welcome' && (
        <div className="surface-burgundy fixed inset-0 z-[100] flex items-center justify-center px-6">
          <style>{`
            .glass-btn {
              border: 1px solid rgba(255,255,255,.45);
              background: linear-gradient(135deg, rgba(255,255,255,.28), rgba(255,255,255,.06));
              -webkit-backdrop-filter: blur(14px);
              backdrop-filter: blur(14px);
              box-shadow: inset 0 1px 1px rgba(255,255,255,.65), inset 0 -10px 20px rgba(255,255,255,.08), 0 18px 40px rgba(0,0,0,.4);
              transition: transform .15s;
              -webkit-tap-highlight-color: transparent;
            }
            .glass-btn:active { transform: scale(1.12, .84); }
            .glass-btn.jelly { animation: jelly .7s both; }
            @keyframes jelly {
              0% { transform: scale(1.12, .84); }
              30% { transform: scale(.86, 1.16); }
              50% { transform: scale(1.08, .93); }
              70% { transform: scale(.96, 1.04); }
              100% { transform: scale(1); }
            }
          `}</style>
          <button
            type="button"
            dir="ltr"
            onClick={handleOpenInvitation}
            className={`glass-btn cursor-pointer rounded-full px-10 py-5 text-2xl tracking-wide text-[#F8F5EF] ${isOpening ? 'jelly' : ''}`}
          >
            Open Invitation
          </button>
        </div>
      )}

      {/* Stage 1: 3D kinetic letter/number vinyl intro zooming straight into the hands & envelope */}
      {stage === 'intro' && (
        <VinylIntro
          replayKey={replayKey}
          onFirstTouch={tryStartAudio}
          onOpenComplete={() => {
            setStage('envelope');
          }}
        />
      )}
    </div>
  );
}
