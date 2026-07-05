'use client';

import { useState } from 'react';
import { Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ROLES = ['Procurement', 'General Manager', 'Housekeeping', 'F&B', 'Other'];
const COUNTRY_CODES = ['+966', '+971', '+973', '+974', '+965', '+968', '+20'];
const PROPERTY_SIZES = [
  'Under 100 rooms',
  '100 – 300 rooms',
  '300+ rooms',
  'Multi-property',
];
const INTERESTS = [
  'Bed Linen',
  'Bath',
  'Amenities',
  'Apparel',
  'Healthcare',
] as const;
const TIMELINES = [
  'Immediate',
  '1 – 3 months',
  '3 – 6 months',
  'Just researching',
];

type Errors = Partial<Record<string, string>>;

export function QuoteRequestForm({
  defaultProduct,
  onDone,
}: {
  defaultProduct?: string;
  onDone?: () => void;
}) {
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle');

  const toggleInterest = (v: string) =>
    setInterests((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = Object.fromEntries(fd.entries()) as Record<string, string>;

    const next: Errors = {};
    if (!values.name?.trim()) next.name = 'Please enter your name.';
    if (!values.company?.trim())
      next.company = 'Please enter your company or hotel.';
    if (!values.role) next.role = 'Please select your role.';
    if (!values.email?.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
      next.email = 'Please enter a valid email.';

    setErrors(next);
    if (Object.keys(next).length) {
      const first = document.getElementById(Object.keys(next)[0]);
      first?.focus();
      return;
    }

    setStatus('loading');
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          interests,
          product: defaultProduct ?? null,
          source: defaultProduct ? 'product-detail' : 'contact-page',
        }),
      });
      setStatus('done');
      onDone?.();
    } catch {
      setStatus('idle');
    }
  }

  if (status === 'done') {
    return (
      <div className="flex flex-col items-center gap-4 border border-brand-charcoal/10 bg-brand-cream px-8 py-16 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-red text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="font-serif text-3xl text-brand-charcoal">Thank you.</h3>
        <p className="max-w-sm text-brand-charcoal/70">
          A specialist will reach out within 24 hours to discuss your linen
          program.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {defaultProduct && (
        <div className="border border-brand-red/20 bg-brand-cream px-4 py-3 text-sm text-brand-charcoal">
          Enquiring about:{' '}
          <span className="font-medium text-brand-red">{defaultProduct}</span>
          <input type="hidden" name="productRef" value={defaultProduct} />
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <Input
            id="name"
            name="name"
            placeholder="Your name"
            aria-invalid={!!errors.name}
          />
        </Field>
        <Field label="Company / Hotel Name" required error={errors.company}>
          <Input
            id="company"
            name="company"
            placeholder="Property or company"
            aria-invalid={!!errors.company}
          />
        </Field>

        <Field label="Role" required error={errors.role}>
          <select
            id="role"
            name="role"
            defaultValue=""
            aria-invalid={!!errors.role}
            className={selectClass(!!errors.role)}
          >
            <option value="" disabled>
              Select your role
            </option>
            {ROLES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Email" required error={errors.email}>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
          />
        </Field>

        <Field label="Phone">
          <div className="flex gap-2">
            <select
              name="countryCode"
              defaultValue="+966"
              aria-label="Country code"
              className={cn(selectClass(false), 'w-24 shrink-0')}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="50 000 0000"
            />
          </div>
        </Field>

        <Field label="Property Size">
          <select
            name="propertySize"
            defaultValue=""
            className={selectClass(false)}
          >
            <option value="" disabled>
              Select size
            </option>
            {PROPERTY_SIZES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Product Interest">
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((v) => {
            const active = interests.includes(v);
            return (
              <button
                key={v}
                type="button"
                onClick={() => toggleInterest(v)}
                aria-pressed={active}
                className={cn(
                  'border px-4 py-2 text-xs uppercase tracking-widest transition-colors',
                  active
                    ? 'border-brand-red bg-brand-red text-white'
                    : 'border-brand-charcoal/20 text-brand-charcoal/70 hover:border-brand-red hover:text-brand-red'
                )}
              >
                {v}
              </button>
            );
          })}
        </div>
      </Field>

      <Field label="Estimated Timeline">
        <select
          name="timeline"
          defaultValue=""
          className={selectClass(false)}
        >
          <option value="" disabled>
            Select timeline
          </option>
          {TIMELINES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Message">
        <Textarea
          id="message"
          name="message"
          placeholder="Tell us about your property and what you're looking for…"
        />
      </Field>

      <Button type="submit" size="lg" disabled={status === 'loading'}>
        {status === 'loading' ? 'Sending…' : 'Submit Quote Request'}
      </Button>
    </form>
  );
}

function selectClass(invalid: boolean) {
  return cn(
    'h-12 w-full border bg-white px-4 text-sm text-brand-charcoal transition-colors focus:border-brand-red focus:outline-none focus:ring-1 focus:ring-brand-red',
    invalid ? 'border-brand-red bg-brand-cream' : 'border-brand-charcoal/20'
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label>
        {label}
        {required && <span className="ml-1 text-brand-red">*</span>}
      </Label>
      {children}
      {error && <p className="text-xs text-brand-red">{error}</p>}
    </div>
  );
}
