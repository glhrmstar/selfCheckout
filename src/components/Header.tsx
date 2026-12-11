import { useState } from 'react';
import { navLinks, SPECIALIST_URL } from '../data/content';
import { Logo } from './Logo';

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="header">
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
