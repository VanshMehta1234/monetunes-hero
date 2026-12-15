import { useEffect, useRef, useState } from 'react';
import { CaretDownIcon, ListIcon, XIcon } from '@phosphor-icons/react';

const links = [
  { label: 'Pricing', href: 'https://www.monetunes.com/pricing' },
  { label: 'Partners', href: 'https://www.monetunes.com/partners' },
  { label: 'How it works', href: 'https://www.monetunes.com/how-it-works' },
];

function UseCases() {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function outside(event: PointerEvent) {
      if (event.target instanceof Node && !ref.current?.contains(event.target)) ref.current?.removeAttribute('open');
    }
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  return (
    <details ref={ref} className="use-cases relative" onKeyDown={event => {
      if (event.key === 'Escape') {
        ref.current?.removeAttribute('open');
        ref.current?.querySelector('summary')?.focus();
      }
    }}>
      <summary className="flex cursor-pointer list-none items-center gap-1.5 py-2 hover:text-primary">Use Cases <CaretDownIcon size={12} /></summary>
      <div className="use-cases-menu absolute top-full left-0 min-w-52 rounded-sm border border-edge bg-surface p-2 shadow-xl">
        <a className="block rounded-sm px-3 py-3 hover:bg-white/5 hover:text-primary" href="https://app.monetunes.com/signup">Artists & songwriters</a>
        <a className="block rounded-sm px-3 py-3 hover:bg-white/5 hover:text-primary" href="https://www.monetunes.com/partners">Labels & publishers</a>
      </div>
    </details>
  );
}

export function Header({ onBookDemo }: { onBookDemo: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target) && !toggle.current?.contains(event.target)) setMenuOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMenuOpen(false); toggle.current?.focus(); }
    }
    function focusLeaves(event: FocusEvent) {
      if (event.target instanceof Node && !panel.current?.contains(event.target) && !toggle.current?.contains(event.target)) setMenuOpen(false);
    }
    const desktop = window.matchMedia('(min-width: 1280px)');
    function closeOnDesktop() { if (desktop.matches) setMenuOpen(false); }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', focusLeaves);
    desktop.addEventListener('change', closeOnDesktop);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', focusLeaves);
      desktop.removeEventListener('change', closeOnDesktop);
    };
  }, [menuOpen]);

  return (
    <header className="site-header absolute inset-x-0 top-0">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-6">
        <a href="/" aria-label="Monetunes home" className="shrink-0"><img src="/brand/monetunes-logo-ZmnGP0Fq.webp" alt="Monetunes" width="150" height="28" className="h-7 w-auto" /></a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 text-sm font-medium text-muted xl:flex">
          {links.map(link => <a key={link.label} href={link.href} className="nav-link">{link.label}</a>)}
          <UseCases />
          <a href="https://www.monetunes.com/blog" className="nav-link">Blog</a>
          <a href="https://www.monetunes.com/free-royalty-calculator" className="calculator-link whitespace-nowrap rounded-sm border border-brand/15 bg-brand/5 px-2 py-1 text-brand hover:bg-brand/10">Free Royalty Calculator</a>
        </nav>
        <div className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium xl:flex">
          <button onClick={onBookDemo} className="button-primary px-3 py-2.5 text-xs font-semibold">Book a demo</button>
          <span className="h-9 border-l border-white/10" aria-hidden="true" />
          <a className="nav-link text-muted" href="https://app.monetunes.com/login">Sign in</a>
          <a className="nav-link text-muted" href="https://app.monetunes.com/signup">Sign up</a>
        </div>
        <div className="flex items-center gap-2 xl:hidden">
          <a href="https://app.monetunes.com/signup" className="button-secondary px-3 py-2 text-sm font-semibold">Sign up</a>
          <button ref={toggle} onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} className="flex size-11 items-center justify-center rounded-sm text-muted hover:text-primary">
            {menuOpen ? <XIcon size={25} /> : <ListIcon size={25} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav ref={panel} id="mobile-menu" aria-label="Mobile navigation" className="mobile-menu absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-edge bg-canvas px-6 py-5 text-sm font-medium text-muted xl:hidden">
          {[...links, { label: 'Blog', href: 'https://www.monetunes.com/blog' }, { label: 'Free Royalty Calculator', href: 'https://www.monetunes.com/free-royalty-calculator' }].map(link => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="block rounded-sm py-3 hover:text-primary">{link.label}</a>)}
          <UseCases />
          <div className="mt-5 flex items-center gap-6 border-t border-edge pt-5">
            <button className="button-primary px-4 py-3 text-primary" onClick={() => { setMenuOpen(false); onBookDemo(); }}>Book a demo</button>
            <a href="https://app.monetunes.com/login" className="nav-link">Sign in</a>
          </div>
        </nav>
      )}
    </header>
  );
}
