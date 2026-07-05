'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

export function LeadCTA() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'homepage-cta' }),
      });
      setStatus('done');
      form.reset();
    } catch {
      setStatus('idle');
    }
  }

  return (
    <section className="bg-brand-maroon py-20 text-white lg:py-28">
      <div className="container-tight grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <p className="label-eyebrow text-white/70">Start a Conversation</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Planning your next linen program?
          </h2>
          <p className="mt-5 max-w-md text-lg text-white/80">
            Get a tailored quote within 24 hours.
          </p>
        </div>

        {status === 'done' ? (
          <div className="flex items-start gap-4 border border-white/20 bg-white/5 p-8">
            <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center bg-white text-brand-maroon">
              <Check className="h-4 w-4" />
            </span>
            <div>
              <h3 className="font-serif text-2xl">Thank you.</h3>
              <p className="mt-2 text-sm text-white/80">
                A specialist will reach out within 24 hours.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
            <Input
              name="name"
              required
              placeholder="Name"
              aria-label="Name"
              className="border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
            />
            <Input
              name="company"
              required
              placeholder="Hotel / Company"
              aria-label="Hotel or Company"
              className="border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
            />
            <Input
              name="email"
              type="email"
              required
              placeholder="Email"
              aria-label="Email"
              className="border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
            />
            <Input
              name="phone"
              type="tel"
              placeholder="Phone"
              aria-label="Phone"
              className="border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
            />
            <Textarea
              name="message"
              placeholder="Message"
              aria-label="Message"
              className="sm:col-span-2 border-white/25 bg-white/10 text-white placeholder:text-white/50 focus:border-white focus:ring-white"
            />
            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="light"
                size="lg"
                disabled={status === 'loading'}
                className="w-full sm:w-auto"
              >
                {status === 'loading' ? 'Sending…' : 'Request a Quote'}
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
