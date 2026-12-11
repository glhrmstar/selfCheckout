import { useEffect, useState } from 'react';
import { navLinks, SPECIALIST_URL } from '../data/content';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const isDesktop = useMediaQuery('(min-width: 961px)');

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
        <a href="#planos" className="header__brand" onClick={close}>
          <Logo />
        </a>

        <nav className="header__nav" aria-label="Navegação principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--outline btn--sm header__cta" href={SPECIALIST_URL}>
          Fale com especialista
        </a>

        <button
          type="button"
          className="header__menu"
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <img src="./assets/icon-menu.svg" width={24} height={24} alt="" />
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" className="header__mobile" aria-label="Navegação principal (mobile)">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a className="btn btn--outline btn--sm" href={SPECIALIST_URL} onClick={close}>
            Fale com especialista
          </a>
        </nav>
      )}
    </header>
  );
}
