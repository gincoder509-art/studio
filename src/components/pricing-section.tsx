'use client';

import { useEffect, useState } from 'react';
import { CheckCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { track } from '@vercel/analytics';

type Pack = { name: string; desc: string; features: string[] };
type Currency = { code: string; symbol: string; prices: string[]; suffix: string[] };
type Pricing = {
  badge: string;
  title: string;
  subtitle: string;
  cta: string;
  popular: string;
  currencyLabel: string;
  note: string;
  currencyNote?: string;
  defaultCurrency: string;
  currencies: Currency[];
  packs: Pack[];
};

export function PricingSection({ pricing }: { pricing: Pricing }) {
  const [code, setCode] = useState(pricing.defaultCurrency || 'HTG');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('gin-currency');
      if (saved && pricing.currencies.some((c) => c.code === saved)) setCode(saved);
    } catch {}
  }, [pricing.currencies]);

  const currency =
    pricing.currencies.find((c) => c.code === code) || pricing.currencies[0];

  function pick(next: string) {
    setCode(next);
    try {
      window.localStorage.setItem('gin-currency', next);
    } catch {}
  }

  return (
    <section id="tarifs" className="w-full py-12 md:py-24 lg:py-32 bg-card/60">
      <div className="container px-4 md:px-6">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <Badge variant="secondary">{pricing.badge}</Badge>
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
            {pricing.title}
          </h2>
          <p className="text-foreground/75 md:text-lg">{pricing.subtitle}</p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-xs uppercase tracking-wider text-foreground/50">
            {pricing.currencyLabel}
          </span>
          {pricing.currencies.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => pick(c.code)}
              aria-pressed={c.code === code}
              className={
                'rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ' +
                (c.code === code
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-background/60 text-foreground/70 hover:border-primary/60')
              }
            >
              {c.code}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {pricing.packs.map((pack, i) => (
            <div
              key={pack.name}
              className={
                'relative flex flex-col rounded-2xl border p-6 ' +
                (i === 1
                  ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                  : 'border-border bg-background/60')
              }
            >
              {i === 1 && (
                <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-primary-foreground">
                  {pricing.popular}
                </span>
              )}
              <h3 className="font-headline text-xl font-bold">{pack.name}</h3>
              <p className="mt-1 text-sm text-foreground/70">{pack.desc}</p>

              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-headline text-3xl font-bold text-primary">
                  {currency.prices[i]} {currency.symbol}
                </span>
                <span className="text-lg font-semibold text-primary">
                  {currency.suffix[i]}
                </span>
              </div>

              <ul className="mt-5 flex-1 space-y-2 text-sm text-foreground/80">
                {pack.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <CheckCircle className="mt-0.5 h-4 w-4 flex-none text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button asChild className="mt-6 w-full" variant={i === 1 ? 'default' : 'outline'}>
                <a
                  href={`https://wa.me/50944539500?text=${encodeURIComponent(
                    `Bonjour, je veux la formule ${pack.name} (${currency.prices[i]} ${currency.code}). Mon commerce est a : `
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('whatsapp_click', { offer: pack.name, currency: currency.code })}
                >
                  {pricing.cta}
                </a>
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-foreground/60">{pricing.note}</p>
        {pricing.currencyNote && (
          <p className="mt-2 text-center text-xs text-foreground/45">{pricing.currencyNote}</p>
        )}
      </div>
    </section>
  );
}
