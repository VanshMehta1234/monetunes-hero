import { useRef, useState } from 'react';
import { ArrowUpRightIcon, XIcon } from '@phosphor-icons/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { SocietyStrip } from './components/SocietyStrip';

export function App() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [artist, setArtist] = useState<string | null>(null);
  const [motionPaused, setMotionPaused] = useState(false);

  function openDialog(artistName: string | null = null) {
    setArtist(artistName);
    dialog.current?.showModal();
  }

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header onBookDemo={() => openDialog()} />
      <main id="main" tabIndex={-1} className="outline-none">
        <section aria-labelledby="hero-heading" className="min-h-[100dvh] bg-canvas" data-motion-paused={motionPaused}>
          <div className="mx-auto max-w-7xl px-6">
            <Hero onSearch={openDialog} onBookDemo={() => openDialog()} />
            <SocietyStrip paused={motionPaused} onToggleMotion={() => setMotionPaused(paused => !paused)} />
          </div>
        </section>
      </main>

      <dialog ref={dialog} aria-labelledby="dialog-title" aria-describedby="dialog-description" className="handoff-dialog">
        <div className="relative p-7 sm:p-9">
          <button type="button" autoFocus aria-label="Close dialog" className="absolute top-3 right-3 rounded-sm p-2 text-muted hover:text-primary" onClick={() => dialog.current?.close()}>
            <XIcon size={20} />
          </button>
          <img src="/brand/favicon-512.webp" width="36" height="36" alt="" className="mb-6" />
          <h2 id="dialog-title" className="text-2xl font-bold tracking-tight">{artist ? 'Find your missing royalties.' : 'Talk to Monetunes.'}</h2>
          <p id="dialog-description" className="mt-4 text-sm leading-relaxed text-muted">
            {artist
              ? <>You entered <strong className="break-words text-primary">{artist}</strong>. This is a frontend recreation; it does not run a royalty search. Continue to Monetunes’ calculator to enter your artist and get an estimate.</>
              : 'This is a frontend recreation. To arrange a demo for your label, publishing company, or management team, continue to the official Monetunes website.'}
          </p>
          <a href={artist ? 'https://www.monetunes.com/free-royalty-calculator' : 'https://www.monetunes.com/'} target="_blank" rel="noopener noreferrer" className="button-primary mt-7 inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-sm font-semibold">
            Continue to Monetunes <ArrowUpRightIcon size={17} /><span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </dialog>
    </>
  );
}
