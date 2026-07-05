import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="container-tight flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="label-eyebrow">Error 404</p>
      <h1 className="mt-4 font-serif text-5xl text-brand-charcoal">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-brand-charcoal/60">
        The page you’re looking for has moved or no longer exists. Let’s get you
        back to the collection.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild>
          <Link href="/">Return Home</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/products">Browse Products</Link>
        </Button>
      </div>
    </section>
  );
}
