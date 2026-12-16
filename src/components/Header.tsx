import { useEffect, useState } from 'react';
import { navLinks } from '../data/content';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Logo } from './Logo';

const ChevronRight = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" className="header__chevron">
    <path d="m9 6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CloseIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isDesktop = useMediaQuery('(min-width: 1101px)');

  // Fecha o menu se a tela passar para o layout desktop (onde o botão some).
  useEffect(() => {
    if (isDesktop) setOpen(false);
  }, [isDesktop]);

  // Menu em tela cheia: trava a rolagem da página e fecha com Esc.
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <header className={`header${open ? ' header--open' : ''}`}>
      <div className="header__inner container">
        <a href="#inicio" className="header__brand" onClick={close}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          {navLinks
            .filter((link) => link.desktop)
            .map((link) => (
              <a key={link.label} href={link.href} data-label={link.label}>
                {link.label}
              </a>
            ))}
        </nav>

        <a className="btn btn--primary btn--sm header__cta" href="#planos">
          Contratar agora
        </a>

        <button
          type="button"
          className="header__menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <CloseIcon /> : <img src="./assets/icon-menu.svg" width={24} height={24} alt="" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="header__mobile" aria-label="Navegação principal (mobile)">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={close}>
              {link.label}
              <ChevronRight />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
