import { plans, SPECIALIST_URL, type PlanCard } from '../data/content';
import type { CSSProperties } from 'react';
import { getTextGenerateTotalDuration, TextGenerateEffect } from './TextGenerateEffect';

const TITLE_LINES = ['Escolha o plano perfeito', 'para sua empresa'];
// Frase inteira aparece de uma vez (stagger 0): todas as palavras animam juntas.
const TITLE_WORD_DURATION = 0.6;
const TITLE_WORD_STAGGER = 0;
// Intervalo (s) entre o card do centro e os das pontas.
const CARD_STAGGER = 0.2;

// Os cards entram depois que o título termina: primeiro o do centro, depois os das pontas.
function cardEnterDelay(index: number, total: number) {
  const titleEnd = getTextGenerateTotalDuration(TITLE_LINES, TITLE_WORD_DURATION, TITLE_WORD_STAGGER);
  const distanceFromCenter = Math.abs(index - (total - 1) / 2);
  return titleEnd + Math.ceil(distanceFromCenter) * CARD_STAGGER;
}

function Card({ plan, enterDelay }: { plan: PlanCard; enterDelay: number }) {
  const titleId = `plan-${plan.id}-title`;
  return (
    <article
      className={`plan-card${plan.featured ? ' plan-card--featured' : ''}`}
      aria-labelledby={titleId}
      style={{ '--enter-delay': `${enterDelay}s` } as CSSProperties}
    >
      <div className="plan-card__head">
        <h3 id={titleId} className="plan-card__name">
          {plan.name}
        </h3>
        {plan.badge && <span className="badge">{plan.badge}</span>}
      </div>

      <div className="plan-card__main">
        <p className="plan-card__price">
          <span className="plan-card__amount">{plan.price}</span>
          <span className="plan-card__suffix">{plan.priceSuffix}</span>
        </p>
        <a className="btn btn--primary btn--block" href={SPECIALIST_URL}>
          {plan.ctaLabel}
        </a>
        <p className="feature">
          <img src="./assets/icon-sparkle.svg" width={16} height={16} alt="" />
          {plan.highlight}
        </p>
      </div>

      <hr className="plan-card__divider" />

      <ul className="plan-card__features">
        {plan.features.map((feature, i) => (
          <li key={`${feature}-${i}`} className="feature">
            <img src="./assets/icon-check.svg" width={16} height={16} alt="" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PricingSection() {
  return (
    <section id="planos" className="section pricing" aria-labelledby="planos-title">
      <div className="container">
        <h1 id="planos-title" className="section__title">
          <TextGenerateEffect
            lines={TITLE_LINES}
            duration={TITLE_WORD_DURATION}
            stagger={TITLE_WORD_STAGGER}
          />
        </h1>
        <div className="pricing__grid">
          {plans.map((plan, i) => (
            <Card key={plan.id} plan={plan} enterDelay={cardEnterDelay(i, plans.length)} />
          ))}
        </div>
        <p className="pricing__help">
          Precisa de ajuda para escolher? <a href={SPECIALIST_URL}>Fale com um especialista</a>
        </p>
      </div>
    </section>
  );
}
