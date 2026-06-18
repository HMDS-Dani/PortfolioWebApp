'use client';

import { useEffect, useRef } from 'react';
import { useMounted } from '@/lib/useMounted';

const VIDEO_SOURCES = [
  '/videos/hero-coding.mp4',
  'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-programmer-writing-code-on-a-laptop-492-large.mp4',
];

export default function HeroBackground() {
  const mounted = useMounted();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const play = () => video.play().catch(() => undefined);
    play();
    video.addEventListener('loadeddata', play);
    return () => video.removeEventListener('loadeddata', play);
  }, [mounted]);

  if (!mounted) {
    return <div className="hero-bg hero-bg--fallback" aria-hidden="true" suppressHydrationWarning />;
  }

  return (
    <div className="hero-bg" aria-hidden="true" suppressHydrationWarning>
      <video ref={videoRef} className="hero-bg__video" autoPlay muted loop playsInline preload="metadata">
        {VIDEO_SOURCES.map((src) => (
          <source key={src} src={src} type="video/mp4" />
        ))}
      </video>
      <div className="hero-bg__overlay" />
      <div className="hero-bg__vignette" />
      <div className="hero-bg__grid" />
      <div className="hero-bg__orb hero-bg__orb--1" />
      <div className="hero-bg__orb hero-bg__orb--2" />
      <div className="hero-bg__noise" />
    </div>
  );
}
