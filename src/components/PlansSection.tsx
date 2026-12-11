import type { CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import { CHECKOUT_URL, formatBRL, PLAN_HIGHLIGHT, plans, PRICE_SUFFIX, SPECIALIST_URL, type Plan } from '../data/content';

// Espera (s) depois do título aparecer.
const CARD_BASE_DELAY = 0.2;
// Intervalo (s) entre o card do centro e os das pontas.
const CARD_STAGGER = 0.2;

/** Ordem de entrada: card do centro primeiro, depois os das pontas. */
export function cardEnterDelay(index: number, total: number) {
  const distanceFromCenter = Math.abs(index - (total - 1) / 2);
  return CARD_BASE_DELAY + Math.ceil(distanceFromCenter) * CARD_STAGGER;
}

function Card({ plan, enterDelay }: { plan: Plan; enterDelay: number }) {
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
          <span className="plan-card__amount">{formatBRL(plan.priceCents)}</span>
          <span className="plan-card__suffix">{PRICE_SUFFIX}</span>
        </p>
        <a className="btn btn--primary btn--block" href={CHECKOUT_URL}>
          Comprar {plan.name}
        </a>
        <p className="feature">
          <img src="./assets/icon-sparkle.svg" width={16} height={16} alt="" />
          {PLAN_HIGHLIGHT}
        </p>
      </div>

      <hr className="plan-card__divider" />

      <ul className="plan-card__features">
        {plan.features.map((feature) => (
          <li key={feature} className="feature">
            <img src="./assets/icon-check.svg" width={16} height={16} alt="" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PlansSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="planos" className="n-sec plans" aria-labelledby="planos-title" data-stack-panel>
      <div ref={ref} className={`plans__in reveal${inView ? ' reveal--visible' : ''}`}>
        <div className="n-head">
          <h2 id="planos-title" className="n-h">
            Escolha o plano ideal para seu time
          </h2>
          <p className="n-sub">Valor por colaborador, por mês. Quanto mais colaboradores, menor o valor por vida.</p>
        </div>
        <div className="plans__grid">
          {plans.map((plan, i) => (
            <Card key={plan.id} plan={plan} enterDelay={cardEnterDelay(i, plans.length)} />
          ))}
        </div>
        <p className="n-help">
          Precisa de ajuda para escolher? <a href={SPECIALIST_URL}>Fale com um especialista</a>
        </p>
      </div>
    </section>
  );
}
