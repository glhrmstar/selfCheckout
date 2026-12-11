import { useId, useState, type ReactNode } from 'react';
import { footerContent } from '../data/content';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Logo } from './Logo';

const external = { target: '_blank', rel: 'noopener noreferrer' } as const;

// Ícones inline (equivalentes aos Material Symbols do site de referência), sem carregar fonte de ícones.
const icons: Record<string, ReactNode> = {
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  appStore: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.05 12.54c-.03-2.62 2.14-3.88 2.24-3.94-1.22-1.79-3.12-2.03-3.8-2.06-1.62-.16-3.16.95-3.98.95-.83 0-2.09-.93-3.44-.9-1.77.03-3.4 1.03-4.3 2.6-1.84 3.19-.47 7.9 1.31 10.49.88 1.27 1.92 2.69 3.28 2.64 1.32-.05 1.82-.85 3.42-.85 1.59 0 2.05.85 3.44.82 1.42-.02 2.32-1.29 3.18-2.56 1.01-1.47 1.42-2.9 1.44-2.98-.03-.01-2.76-1.06-2.79-4.21zM14.5 5.13c.72-.87 1.21-2.08 1.08-3.29-1.04.04-2.32.7-3.06 1.57-.66.77-1.24 2.01-1.09 3.19 1.16.09 2.35-.59 3.07-1.47z" />
    </svg>
  ),
  googlePlay: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.3c-.4.4-.6 1-.6 1.8v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.6 2.3zM17.3 15.1l-3-3 3-3 3.6 2c1 .6 1 1.5 0 2.1l-3.6 1.9zM13.4 12.4l-9.3 9.3c.3.3.9.4 1.6 0l10.8-6.1-3.1-3.2zM13.4 11.6l3.1-3.1L5.7 2.3c-.7-.4-1.3-.3-1.6.1l9.3 9.2z" />
    </svg>
  ),
  help: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M9.6 9.4a2.4 2.4 0 0 1 4.7.7c0 1.6-2.3 2-2.3 3.4" />
      <circle cx="12" cy="16.8" r=".6" fill="currentColor" stroke="none" />
    </svg>
  ),
  article: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="1.5" />
      <path d="M8 9h8M8 12h8M8 15h5" />
    </svg>
  ),
  campaign: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10v4h3l5 3.5v-11L7 10H4z" />
      <path d="M7 14l1 4.5h2L9.3 15" />
      <path d="M17 12h3M16.5 7.5l2.5-1.5M16.5 16.5l2.5 1.5" />
    </svg>
  ),
};

function TechnicalResponsibles() {
  // No desktop a lista fica sempre aberta; no mobile vira um acordeão (como no site de referência).
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [open, setOpen] = useState(false);
  const listId = useId();
  const expanded = isDesktop || open;

  return (
    <div className="footer__col">
      <h2 className="footer__heading">
        <button
          type="button"
          className="footer__toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          disabled={isDesktop}
          onClick={() => setOpen((value) => !value)}
        >
          <span>Responsáveis técnicos</span>
          <svg
            className={`footer__chevron${expanded ? ' footer__chevron--open' : ''}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </h2>
      <ul id={listId} className="footer__responsibles" hidden={!expanded}>
        {footerContent.responsaveis.map((person) => (
          <li key={person.name}>
            <div className="footer__person">{person.name}</div>
            <div>{person.role}</div>
            <div>{person.reg}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { legal, social, channels } = footerContent;

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col">
          <div className="footer__logo">
            <Logo />
          </div>
          <p className="footer__tagline">{footerContent.tagline}</p>
          <div className="footer__copyright">© {new Date().getFullYear()} Starbem.</div>
          <div className="footer__legal">
            <a href={legal[0].href} {...external}>
              {legal[0].label}
            </a>
          </div>
          <div className="footer__legal footer__legal--with-social">
            <a href={legal[1].href} {...external}>
              {legal[1].label}
            </a>
            <div className="footer__social">
              <a href={social.linkedin} aria-label="LinkedIn" {...external}>
                {icons.linkedin}
              </a>
              <a href={social.instagram} aria-label="Instagram" {...external}>
                {icons.instagram}
              </a>
              <a href={social.appStore} aria-label="App Store" {...external}>
                {icons.appStore}
              </a>
              <a href={social.googlePlay} aria-label="Google Play" {...external}>
                {icons.googlePlay}
              </a>
            </div>
          </div>
        </div>

        <TechnicalResponsibles />

        <div className="footer__col">
          <h2 className="footer__heading">Canais</h2>
          <ul className="footer__channels">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a href={channel.href} {...external}>
                  <span className="footer__channel-icon">{icons[channel.icon]}</span>
                  <span>{channel.label}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="footer__reputation">
            <h2 className="footer__heading">Reputação Reclame Aqui</h2>
            <a
              className="footer__reclame-aqui"
              href={footerContent.reclameAquiUrl}
              aria-label="Reputação da Starbem no Reclame Aqui"
              {...external}
            >
              <img src="./assets/reclame-aqui.png" width={180} height={81} alt="Reclame Aqui - Ótima 8.8 / 10" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
