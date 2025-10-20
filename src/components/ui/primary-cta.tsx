'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type ButtonProps = React.ComponentProps<typeof Button>;

export function PrimaryCTA({ className, size = 'lg', ...props }: ButtonProps) {
  return (
    <Button
      size={size}
      className={cn(
        'relative overflow-hidden rounded-full px-8 py-3 text-base font-semibold transition-all focus-visible:outline-none',
        'bg-gradient-to-r from-brand-cream via-brand-sand to-brandAccent-saffron text-brand-espresso shadow-lg shadow-brand-espresso/10 hover:-translate-y-0.5 hover:shadow-brand-espresso/25',
        'dark:from-brand-espresso dark:via-brand-pistachio dark:to-brandAccent-turkish dark:text-brand-cardamom dark:shadow-black/40 dark:hover:shadow-black/55',
        'focus-visible:ring-2 focus-visible:ring-brand-pistachio focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        className,
      )}
      {...props}
    />
  );
}
