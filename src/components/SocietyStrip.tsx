import { useState } from 'react';
import { PauseIcon, PlayIcon } from '@phosphor-icons/react';

const societies = [
  ['AACIMH', 'AACIMH__1_.webp'], ['ABRAMUS', 'Abramus.webp'], ['ACAM', 'ACAM__1_.webp'],
  ['ACDAM', 'ACDAM__2_.webp'], ['ACUM', 'ACUM__1_.webp'], ['ADDAF', 'ADDAF__1_.webp'],
  ['AEI-GUATEMALA', 'AEI.webp'], ['AGADU', 'AGADU__2_.webp'], ['AKKA-LAA', 'AKKA-LAA.webp'],
  ['AKM', 'AKM.webp'], ['ALBAUTOR', 'ALBAUTOR.webp'], ['AMAR', 'amar_2.webp'],
];

export function SocietyStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="societies-heading" className="border-t border-white/[0.06] pt-6 pb-20 md:pt-7">
      <div className="flex items-center justify-between gap-4">
        <h2 id="societies-heading" className="text-[10px] leading-normal font-semibold tracking-[0.18em] text-muted sm:text-[11px]">WE RECONCILE ACROSS 200+ SOCIETIES</h2>
        <button type="button" aria-label={paused ? 'Play society logo animation' : 'Pause society logo animation'} aria-pressed={paused} onClick={() => setPaused(!paused)} className="motion-toggle -my-3 flex size-9 shrink-0 items-center justify-center rounded-sm text-muted transition-colors hover:text-primary">
          {paused ? <PlayIcon size={13} weight="fill" /> : <PauseIcon size={13} weight="fill" />}
        </button>
      </div>
      <div className="society-viewport mt-6 overflow-hidden" data-paused={paused}>
        <div className="society-track flex w-max">
          {[0, 1].map(copy => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
              {societies.map(([name, file]) => <li key={name} className="flex h-16 w-40 shrink-0 items-center justify-center px-10 sm:w-44">
                <img src={`/brand/${file}`} alt={`${name} logo`} width="100" height="64" className="max-h-14 w-auto max-w-full object-contain opacity-70 brightness-0 invert transition-opacity hover:opacity-100" />
              </li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
