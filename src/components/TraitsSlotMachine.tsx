'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';

type SlotColumnProps = {
  items: string[];
  isSpinning: boolean;
  stopAtIndex: number;
  stopAfterMs: number;
  onStopped?: (finalIndex: number) => void;
};

function SlotColumn({ items, isSpinning, stopAtIndex, stopAfterMs, onStopped }: SlotColumnProps) {
  const intervalId = useRef<number | null>(null);
  const stopTimerId = useRef<number | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [spinning, setSpinning] = useState(false);

  useEffect(() => {
    return () => {
      if (intervalId.current) window.clearInterval(intervalId.current);
      if (stopTimerId.current) window.clearTimeout(stopTimerId.current);
    };
  }, []);

  useEffect(() => {
    if (!isSpinning) return;

    setSpinning(true);

    intervalId.current = window.setInterval(() => {
      setCurrentIndex((i) => (i + 1) % items.length);
    }, 90);

    stopTimerId.current = window.setTimeout(() => {
      if (intervalId.current) window.clearInterval(intervalId.current);

      let steps = 8;
      const slow = window.setInterval(() => {
        setCurrentIndex((i) => (i + 1) % items.length);
        steps -= 1;
        if (steps <= 0) {
          window.clearInterval(slow);
          const final = stopAtIndex % items.length;
          setCurrentIndex(final);
          setSpinning(false);
          onStopped?.(final);
        }
      }, 140);
    }, stopAfterMs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSpinning, stopAfterMs, stopAtIndex, items.length]);

  return (
    <div className="relative h-12 w-full overflow-hidden rounded-lg border border-gray-200 bg-gray-50 text-center text-base font-medium text-gray-700 shadow-sm">
      <div className="transition-transform duration-150 ease-out will-change-transform" style={{ transform: `translateY(-${currentIndex * 100}%)` }}>
        {items.map((it, i) => (
          <div key={`${it}-${i}`} className="flex h-12 items-center justify-center select-none">
            {it}
          </div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 rounded-lg ring-0 hover:ring-2 hover:ring-gray-300 transition" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-white/70 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-white/70 to-transparent" />
    </div>
  );
}

type SlotsSectionProps = {
  label: string;
  columns: string[][];
  autoSpin?: boolean;
  onResult?: (finals: string[]) => void;
};

function SlotsSection({ label, columns, autoSpin = true, onResult }: SlotsSectionProps) {
  const [spinning, setSpinning] = useState(false);
  const [finals, setFinals] = useState<string[]>(Array(columns.length).fill(''));
  const [targets, setTargets] = useState<number[]>(columns.map((c) => Math.floor(Math.random() * c.length)));

  const delays = [1000, 1600, 2200];

  useEffect(() => {
    if (!autoSpin) return;
    const t = window.setTimeout(() => triggerSpin(), 250);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const triggerSpin = () => {
    if (spinning) return;
    setTargets(columns.map((c) => Math.floor(Math.random() * c.length)));
    setFinals(Array(columns.length).fill(''));
    setSpinning(true);
  };

  const onStopped = (col: number, finalIndex: number) => {
    setFinals((prev) => {
      const next = [...prev];
      next[col] = columns[col][finalIndex];
      return next;
    });
  };

  useEffect(() => {
    if (spinning && finals.every((v) => v)) {
      setSpinning(false);
      onResult?.(finals);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finals, spinning]);

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-flex h-6 min-w-[5rem] items-center justify-center rounded-full bg-gray-900 px-3 text-xs font-semibold tracking-wide text-white">
          {label}
        </span>
        <button
          onClick={triggerSpin}
          className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50 active:scale-[0.98] transition"
        >
          Çevir
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {columns.map((items, i) => (
          <SlotColumn
            key={i}
            items={items}
            isSpinning={spinning}
            stopAtIndex={targets[i] ?? 0}
            stopAfterMs={delays[i % delays.length]}
            onStopped={(finalIdx) => onStopped(i, finalIdx)}
          />
        ))}
      </div>

      {finals.some(Boolean) && (
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {finals.filter(Boolean).map((t, i) => (
            <span key={i} className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default function TraitsSlotMachine() {
  const pool = ['Empati', 'Sadakat', 'Mesafe', 'İletişim', 'Güven', 'Sabır', 'Esneklik', 'Duyarlılık', 'Destek'];
  const relPool = ['Uyum', 'Gerilim', 'Dengesizlik', 'Denge', 'Yakınlık', 'Uzaklık'];

  const sections = useMemo(
    () => [
      { label: 'SEN', columns: [pool, pool, pool] },
      { label: 'PARTNER', columns: [pool, pool, pool] },
      { label: 'İLİŞKİNİZ', columns: [relPool, relPool, relPool] },
    ],
    [],
  );

  return (
    <div className="w-full space-y-8 rounded-2xl border border-gray-200 bg-white p-6">
      <div className="space-y-1">
        <h3 className="text-2xl font-semibold tracking-tight text-gray-900">3.000’den fazlasına güç sağlıyor</h3>
        <p className="text-lg text-gray-500">dünyanın en etkili takımları</p>
      </div>

      {sections.map((s, i) => (
        <SlotsSection key={i} label={s.label} columns={s.columns} />
      ))}
    </div>
  );
}


