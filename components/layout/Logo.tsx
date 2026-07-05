import Link from 'next/link';
import { cn } from '@/lib/utils';

type LogoProps = {
  className?: string;
  tone?: 'dark' | 'light';
  withTagline?: boolean;
};

export function Logo({
  className,
  tone = 'dark',
  withTagline = true,
}: LogoProps) {
  const base = tone === 'light' ? 'text-white' : 'text-brand-charcoal';
  const sub = tone === 'light' ? 'text-white/60' : 'text-brand-charcoal/50';

  return (
    <Link
      href="/"
      aria-label="RHT — Beyond Linen, home"
      className={cn('inline-flex flex-col leading-none', className)}
    >
      <span className={cn('font-serif text-2xl font-semibold tracking-tight', base)}>
        RHT<span className="text-brand-red">.</span>
      </span>
      {withTagline && (
        <span
          className={cn(
            'mt-1 text-[0.6rem] font-sans uppercase tracking-widest',
            sub
          )}
        >
          Beyond Linen · Est. 1992
        </span>
      )}
    </Link>
  );
}
