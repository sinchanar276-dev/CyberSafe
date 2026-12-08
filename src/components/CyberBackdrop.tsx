import { useEffect, useRef } from 'react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260912_104036_bd6924f6-3c8e-417e-8465-6d03c8c2e9e6.mp4';
const POSTER_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/82e7eb75-c65f-490a-99b5-f3d1cad54200.webp';

const RAIN_STREAKS = [
  { left: '4%', height: '90px', duration: '1.15s', delay: '0s' },
  { left: '11%', height: '130px', duration: '0.95s', delay: '0.35s' },
  { left: '18%', height: '75px', duration: '1.3s', delay: '0.7s' },
  { left: '25%', height: '115px', duration: '1.05s', delay: '0.15s' },
  { left: '33%', height: '140px', duration: '0.9s', delay: '0.55s' },
  { left: '41%', height: '85px', duration: '1.25s', delay: '0.2s' },
  { left: '49%', height: '110px', duration: '1.0s', delay: '0.8s' },
  { left: '58%', height: '125px', duration: '1.1s', delay: '0.4s' },
  { left: '66%', height: '95px', duration: '0.92s', delay: '0.65s' },
  { left: '74%', height: '135px', duration: '1.2s', delay: '0.1s' },
  { left: '82%', height: '80px', duration: '1.08s', delay: '0.5s' },
  { left: '90%', height: '120px', duration: '0.98s', delay: '0.25s' },
  { left: '96%', height: '100px', duration: '1.18s', delay: '0.75s' },
];

export function CyberBackdrop() {
  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoA = videoARef.current;
    const videoB = videoBRef.current;
    if (!videoA || !videoB) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      videoA.removeAttribute('autoplay');
      videoA.pause();
      videoB.pause();
      try {
        videoA.currentTime = 0;
      } catch {
        // ignore seek errors before metadata loads
      }
      return;
    }

    const FADE = 0.9;
    let cur: HTMLVideoElement = videoA;
    let nxt: HTMLVideoElement = videoB;
    let swapping = false;
    let swapTimer: ReturnType<typeof setTimeout> | null = null;

    const playSafe = (v: HTMLVideoElement) => {
      const promise = v.play();
      if (promise && typeof promise.catch === 'function') {
        promise.catch(() => {
          // ignore autoplay restriction errors gracefully
        });
      }
    };

    playSafe(videoA);

    const tick = () => {
      if (swapping || !cur.duration) return;
      if (cur.duration - cur.currentTime > FADE) return;

      swapping = true;
      const out = cur;
      nxt.currentTime = 0;
      playSafe(nxt);
      nxt.classList.add('is-active');
      out.classList.remove('is-active');

      const prevCur = cur;
      cur = nxt;
      nxt = prevCur;

      swapTimer = setTimeout(() => {
        out.pause();
        try {
          out.currentTime = 0;
        } catch {
          // ignore seek errors
        }
        swapping = false;
      }, FADE * 1000 + 100);
    };

    videoA.addEventListener('timeupdate', tick);
    videoB.addEventListener('timeupdate', tick);

    return () => {
      videoA.removeEventListener('timeupdate', tick);
      videoB.removeEventListener('timeupdate', tick);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 isolate pointer-events-none z-0 overflow-hidden bg-slate-100 dark:bg-[#0A0A12]"
    >
      {/* Dual Cross-Fading Globe Video Background Stage */}
      <div
        className="bg-video-stage opacity-75 dark:opacity-100 mix-blend-multiply dark:mix-blend-normal"
        role="img"
        aria-label="Stylised dot-matrix globe of Earth rotating slowly in the background"
      >
        <video
          ref={videoARef}
          id="bgVideoA"
          className="bg-video-layer is-active"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          poster={POSTER_URL}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>

        <video
          ref={videoBRef}
          id="bgVideoB"
          className="bg-video-layer"
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          poster={POSTER_URL}
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>
      </div>

      {/* Atmospheric Scrim & Subtle Accent Rim Blend for High-Contrast HUD Legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(37,99,235,0.08),transparent_62%)] dark:bg-[radial-gradient(circle_at_50%_45%,rgba(0,240,255,0.08),transparent_62%)] dark:mix-blend-screen" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-100/25 via-transparent to-slate-200/45 dark:from-[#0A0A12]/55 dark:via-[#0A0A12]/42 dark:to-[#0A0A12]/80" />

      {/* Subtle Vertical Markers */}
      <div className="hidden xl:flex flex-col items-center gap-3 absolute left-4 top-28 text-[10px] font-mono tracking-[0.25em] text-blue-700/30 dark:text-[#00F0FF]/30 select-none animate-cyber-flicker">
        <span className="[writing-mode:vertical-rl]">CYBERSAFE</span>
        <span className="h-12 w-px bg-current opacity-50" />
        <span className="[writing-mode:vertical-rl]">PROTECTION</span>
      </div>

      <div className="hidden xl:flex flex-col items-center gap-3 absolute right-4 top-36 text-[10px] font-mono tracking-[0.25em] text-rose-700/20 dark:text-[#FF003C]/30 select-none animate-cyber-flicker">
        <span className="[writing-mode:vertical-rl]">ALERT PROTOCOL</span>
        <span className="h-12 w-px bg-current opacity-50" />
        <span className="[writing-mode:vertical-rl]">SECURITY</span>
      </div>

      {/* Animated Rain Streaks (dark mode) */}
      <div className="hidden dark:block absolute inset-0 opacity-45">
        {RAIN_STREAKS.map((streak, i) => (
          <span
            key={i}
            className="rain-streak"
            style={{
              left: streak.left,
              height: streak.height,
              animationDuration: streak.duration,
              animationDelay: streak.delay,
            }}
          />
        ))}
      </div>
    </div>
  );
}
