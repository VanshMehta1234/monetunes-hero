import { useState } from 'react';
import type { FormEvent } from 'react';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import { RoyaltyNetwork } from './RoyaltyNetwork';

type HeroProps = { onSearch: (artist: string) => void; onBookDemo: () => void };

export function Hero({ onSearch, onBookDemo }: HeroProps) {
  const [artist, setArtist] = useState('');
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!artist.trim()) { setError('Enter an artist name or Spotify link.'); return; }
    setError('');
    onSearch(artist.trim());
  }

  return (
    <div className="grid items-center gap-12 pt-[120px] pb-20 md:grid-cols-2 md:gap-10 md:pt-32 md:pb-10 lg:gap-16 lg:pt-40 lg:pb-16">
      <div className="min-w-0">
        <h1 id="hero-heading" className="hero-enter max-w-2xl text-[clamp(2.5rem,12.3vw,3rem)] leading-[0.98] font-extrabold tracking-[-0.025em] text-balance md:text-[clamp(2.5rem,6.4vw,3.75rem)] lg:text-7xl">
          Find royalties you’re <span className="text-brand">owed</span>.
        </h1>
        <p className="hero-enter hero-enter-copy mt-6 max-w-[48ch] text-base leading-relaxed text-muted md:mt-7 md:text-lg">
          Monetunes scans 200+ collection societies to find black box royalties that belong to you. Keep 100% ownership.
        </p>
        <div className="hero-enter hero-enter-form mt-8">
          <form onSubmit={submit} noValidate className="flex flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <div className="relative min-w-0 flex-1">
              <label htmlFor="artist" className="sr-only">Artist name or Spotify link</label>
              <MagnifyingGlassIcon size={17} aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-muted" />
              <input id="artist" name="artist" type="text" autoComplete="off" required maxLength={200} value={artist} onChange={event => { setArtist(event.target.value); if (error) setError(''); }} placeholder="Artist name or Spotify link" aria-invalid={!!error} aria-describedby={error ? 'artist-error' : undefined} className="h-12 w-full rounded-sm border border-edge bg-surface pr-4 pl-11 text-base text-primary transition-colors placeholder:text-muted hover:border-white/25 focus:border-brand focus:outline-2 focus:outline-offset-2 focus:outline-brand/60" />
            </div>
            <button type="submit" className="button-primary h-12 shrink-0 px-7 text-sm font-semibold">Find my royalties</button>
          </form>
          {error && <p id="artist-error" role="alert" className="mt-3 text-sm text-error">{error}</p>}
          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
            <span>Label, publisher or manager?</span>
            <button onClick={onBookDemo} className="button-secondary px-3.5 py-2 text-xs font-semibold text-primary">Book a demo</button>
          </div>
        </div>
      </div>
      <div className="hero-enter hero-enter-network hidden min-w-0 md:block">
        <RoyaltyNetwork />
      </div>
    </div>
  );
}
