'use client';

import { useCallback, useState } from 'react';

function isTouchFlipDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches;
}

export function useTouchFlip() {
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [animatingId, setAnimatingId] = useState<string | null>(null);

  const toggleFlip = useCallback((id: string) => {
    if (!isTouchFlipDevice()) return;

    setAnimatingId(id);
    requestAnimationFrame(() => {
      setFlippedId((prev) => (prev === id ? null : id));
    });
  }, []);

  const handleFlipTransitionEnd = useCallback((id: string, event: React.TransitionEvent) => {
    if (event.propertyName !== 'transform') return;
    if (event.target !== event.currentTarget) return;
    setAnimatingId((current) => (current === id ? null : current));
  }, []);

  return {
    flippedId,
    animatingId,
    toggleFlip,
    handleFlipTransitionEnd,
  };
}
