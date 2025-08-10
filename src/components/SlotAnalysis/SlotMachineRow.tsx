'use client';

import React, { useEffect, useMemo, useState } from 'react';
import SlotColumn from './SlotColumn';

type SlotMachineRowProps = {
  label: 'SEN' | 'PARTNER' | 'İLİŞKİNİZ';
  pool: string[];
  columnsMin?: number;
  columnsMax?: number;
  columnsCountOverride?: number; // sabit kolon sayısı
  active: boolean;
  slow?: boolean;
  onDone?: () => void;
  columnClassName?: string;
};

export default function SlotMachineRow({
  label,
  pool,
  columnsMin = 5,
  columnsMax = 7,
  columnsCountOverride,
  active,
  slow = false,
  onDone,
  columnClassName,
}: SlotMachineRowProps) {
  const columnsCount = useMemo(() => {
    if (typeof columnsCountOverride === 'number') return columnsCountOverride;
    return Math.max(
      columnsMin,
      Math.min(
        columnsMax,
        Math.floor(Math.random() * (columnsMax - columnsMin + 1)) + columnsMin,
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [spinToken, setSpinToken] = useState(0);
  const [stoppedCount, setStoppedCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    setStoppedCount(0);
    setSpinToken((s) => s + 1);
  }, [active]);

  useEffect(() => {
    if (active && stoppedCount >= columnsCount) onDone?.();
  }, [active, stoppedCount, columnsCount, onDone]);

  const baseDelay = slow ? 1400 : 1000;
  const stepDelay = slow ? 600 : 450;

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center gap-3">
        <span className="inline-flex h-6 min-w-[5rem] items-center justify-center rounded-full bg-gray-900 px-3 text-xs font-semibold tracking-wide text-white">
          {label}
        </span>
        <span className="text-xs text-gray-500">
          {slow ? 'dramatik değerlendirme' : 'karakter özellikleri'}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-8">
        {Array.from({ length: columnsCount }).map((_, idx) => (
          <SlotColumn
            key={idx}
            words={pool}
            spinTrigger={spinToken}
            stopAfterMs={baseDelay + idx * stepDelay}
            slow={slow}
            className={columnClassName}
            onStopped={() => setStoppedCount((c) => c + 1)}
          />
        ))}
      </div>
    </div>
  );
}


