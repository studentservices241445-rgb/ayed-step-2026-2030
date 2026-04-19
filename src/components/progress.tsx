'use client';

import * as ProgressPrimitive from '@radix-ui/react-progress';

export function Progress({ value }: { value: number }) {
  return (
    <ProgressPrimitive.Root className="relative h-3 overflow-hidden rounded-full bg-slate-700" value={value}>
      <ProgressPrimitive.Indicator className="h-full rounded-full bg-emerald-500 transition-all" style={{ transform: `translateX(${value - 100}%)` }} />
    </ProgressPrimitive.Root>
  );
}
