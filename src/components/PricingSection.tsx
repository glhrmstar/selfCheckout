import { plans, SPECIALIST_URL, type PlanCard } from '../data/content';

function Card({ plan }: { plan: PlanCard }) {
  const titleId = `plan-${plan.id}-title`;
  return (
    <article
      className={`plan-card${plan.featured ? ' plan-card--featured' : ''}`}
      aria-labelledby={titleId}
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
          Escolha o plano perfeito para sua empresa
        </h1>
        <div className="pricing__grid">
          {plans.map((plan) => (
            <Card key={plan.id} plan={plan} />
          ))}
        </div>
        <p className="pricing__help">
          Precisa de ajuda para escolher? <a href={SPECIALIST_URL}>Fale com um especialista</a>
        </p>
      </div>
    </section>
  );
}
