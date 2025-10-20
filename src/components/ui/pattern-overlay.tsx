'use client';

import { cn } from '@/lib/utils';

type PatternVariant = 'card' | 'tile';

interface PatternOverlayProps {
  variant?: PatternVariant;
  size?: string;
  opacity?: number;
  className?: string;
}

const variantMap: Record<PatternVariant, string> = {
  card: 'bg-card-pattern',
  tile: 'bg-tile-pattern',
};

export function PatternOverlay({
  variant = 'card',
  size = '48px',
  opacity = 0.2,
  className,
}: PatternOverlayProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0',
        variantMap[variant],
        `[background-size:${size}_${size}]`,
        className,
      )}
      style={{ opacity }}
    />
  );
}
