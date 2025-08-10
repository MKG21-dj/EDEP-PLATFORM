'use client';

import React, { useEffect, useRef, useState } from 'react';

type SlotColumnProps = {
  words: string[];
  spinTrigger: number;
  stopAfterMs: number;
  slow?: boolean;
  className?: string;
  onStopped?: (finalWord: string) => void;
};

export default function SlotColumn({
  words,
  spinTrigger,
  stopAfterMs,
  slow = false,
  className = '',
  onStopped,
}: SlotColumnProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalId = useRef<number | null>(null);
  const stopTimerId = useRef<number | null>(null);
  const targetIndexRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (intervalId.current) window.clearInterval(intervalId.current);
      if (stopTimerId.current) window.clearTimeout(stopTimerId.current);
    };
  }, []);

  useEffect(() => {
    targetIndexRef.current = Math.floor(Math.random() * words.length);

    const tickMs = slow ? 140 : 90;
    if (intervalId.current) window.clearInterval(intervalId.current);
    intervalId.current = window.setInterval(() => {
      setCurrentIndex((i) => (i + 1) % words.length);
    }, tickMs);

    if (stopTimerId.current) window.clearTimeout(stopTimerId.current);
    stopTimerId.current = window.setTimeout(() => {
      if (intervalId.current) window.clearInterval(intervalId.current);
      let steps = slow ? 12 : 8;
      const slowTimer = window.setInterval(() => {
        setCurrentIndex((i) => (i + 1) % words.length);
        steps -= 1;
        if (steps <= 0) {
          window.clearInterval(slowTimer);
          const finalIndex = targetIndexRef.current % words.length;
          setCurrentIndex(finalIndex);
          onStopped?.(words[finalIndex]);
        }
      }, tickMs + 50);
    }, stopAfterMs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spinTrigger]);

  return (
    <div
      className={`relative h-12 w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50 text-center text-base font-medium text-gray-700 shadow-sm ${className}`}
      aria-live="polite"
    >
      <div
        className="transition-transform duration-150 ease-out will-change-transform"
        style={{ transform: `translateY(-${currentIndex * 100}%)` }}
      >
        {words.map((w, i) => (
          <div key={`${w}-${i}`} className="flex h-12 select-none items-center justify-center">
            {w}
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white/70 to-transparent" />
    </div>
  );
}


