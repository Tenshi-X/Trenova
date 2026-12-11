'use client';

import Image from 'next/image';
import { Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

const poster = '/demo/trenova-poster.webp';

export default function TerminalDemo() {
  const { language, t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>('idle');
  const showPoster = status === 'idle' || status === 'error';

  useEffect(() => {
    const subtitles = videoRef.current?.textTracks[0];
    if (subtitles) {
      subtitles.mode = language === 'en' ? 'showing' : 'disabled';
    }
  }, [language]);

  function playDemo() {
    const video = videoRef.current;
    if (!video) return;

    setStatus('loading');
    if (video.error) video.load();
    video.focus({ preventScroll: true });
    void video.play().then(
      () => setStatus('ready'),
      () => setStatus(video.error ? 'error' : 'ready'),
    );
  }

  return (
    <section id="demo" aria-labelledby="demo-title" className="min-w-0 scroll-mt-28">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <h2 id="demo-title" className="min-w-0 text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {t('lp_demo_title')}
        </h2>
        <span className="shrink-0 font-mono text-sm tabular-nums text-slate-400">0:40</span>
      </div>

      <div className="relative aspect-video overflow-hidden rounded-sm border border-border bg-background focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-neon">
        <video
          ref={videoRef}
          src="/demo/trenova.mp4"
          poster={poster}
          width={1920}
          height={1080}
          controls={!showPoster}
          playsInline
          preload="none"
          tabIndex={showPoster ? -1 : 0}
          aria-labelledby="demo-title"
          className="block h-full w-full"
          onError={() => setStatus('error')}
        >
          <track kind="captions" src="/demo/trenova-en.vtt" srcLang="en" label="English" />
        </video>

        {showPoster && (
          <button
            type="button"
            onClick={playDemo}
            className="group absolute inset-0 grid cursor-pointer place-items-center"
          >
            <Image
              src={poster}
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full"
              unoptimized
            />
            <span className="sr-only">{t(status === 'error' ? 'lp_demo_retry' : 'lp_demo_play')}</span>
            <span className="pointer-events-none relative grid size-13 place-items-center rounded-full border border-neon/70 bg-background/95 text-neon group-hover:bg-neon group-hover:text-background group-active:scale-95 motion-safe:transition sm:size-15">
              <Play size={21} fill="currentColor" aria-hidden="true" className="ml-0.5" />
            </span>
          </button>
        )}

        {status === 'loading' && (
          <p role="status" className="pointer-events-none absolute inset-0 grid place-items-center text-sm text-foreground">
            <span className="rounded-sm border border-border bg-background px-3 py-2">{t('lp_demo_loading')}</span>
          </p>
        )}
      </div>

      {status === 'error' && <p role="status" className="mt-2 text-sm text-foreground">{t('lp_demo_error')}</p>}
    </section>
  );
}
