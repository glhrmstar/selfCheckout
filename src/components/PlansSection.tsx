import { useId, useState, type CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import {
  bandDiscount,
  bandNote,
  bandRange,
  bandTotalCents,
  CHECKOUT_URL,
  DEFAULT_BAND_INDEX,
  formatBRL,
  LIVES_BANDS,
  PLAN_HIGHLIGHT,
  plans,
  SPECIALIST_URL,
  type Plan,
} from '../data/content';

// Espera (s) depois do título aparecer.
const CARD_BASE_DELAY = 0.2;
// Intervalo (s) entre o card do centro e os das pontas.
const CARD_STAGGER = 0.2;

/** Ordem de entrada: card do centro primeiro, depois os das pontas. */
export function cardEnterDelay(index: number, total: number) {
  const distanceFromCenter = Math.abs(index - (total - 1) / 2);
  return CARD_BASE_DELAY + Math.ceil(distanceFromCenter) * CARD_STAGGER;
}

const ChevronDown = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" className="band__chevron">
    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

function BandLabel({ index, className }: { index: number; className: string }) {
  const discount = bandDiscount(index);
  return (
    <span className={className}>
      <span>{bandRange(index)} vidas</span>
      {discount && <span className="band__off">{discount}</span>}
    </span>
  );
}

function BandSelect({ bandIndex, onChange }: { bandIndex: number; onChange: (index: number) => void }) {
  const noteId = useId();
  return (
    <div className="band">
      {/* Select nativo transparente por cima do visual: teclado, leitor de tela e mobile funcionam sem JS extra. */}
      <div className="band__select">
        {/* Todas as faixas empilhadas na mesma célula (só a atual visível): a largura é sempre a do
            rótulo mais longo, então o campo não muda de tamanho ao trocar a faixa. */}
        <span className="band__value">
          {LIVES_BANDS.map((_, i) => (
            <BandLabel key={i} index={i} className={i === bandIndex ? 'band__current' : 'band__ghost'} />
          ))}
        </span>
        <ChevronDown />
        <select
          value={bandIndex}
          aria-label="Número de vidas"
          aria-describedby={noteId}
          onChange={(e) => onChange(Number(e.target.value))}
        >
          {LIVES_BANDS.map((_, i) => {
            const off = bandDiscount(i);
            return (
              <option key={i} value={i}>
                {bandRange(i)} vidas{off ? ` · ${off}` : ''}
              </option>
            );
          })}
        </select>
      </div>
      <p id={noteId} className="band__note">
        {bandNote(bandIndex)}
      </p>
    </div>
  );
}

function Card({ plan, bandIndex, enterDelay }: { plan: Plan; bandIndex: number; enterDelay: number }) {
  const titleId = `plan-${plan.id}-title`;
  const box = (
    <div className="plan-card__box">
      <h3 id={titleId} className="plan-card__name">
        {plan.name}
      </h3>
      <div className="plan-card__prices">
        <p className="plan-card__row">
          <span>Por vida</span>
          <b>{formatBRL(LIVES_BANDS[bandIndex].priceCents[plan.id])}</b>
        </p>
        <p className="plan-card__row plan-card__row--total">
          <span>Total no mês</span>
          <b>{formatBRL(bandTotalCents(bandIndex, plan.id))}</b>
        </p>
      </div>
      <a className="btn btn--primary btn--block" href={CHECKOUT_URL}>
        Contratar {plan.name}
      </a>
      <ul className="plan-card__features">
        <li className="feature">
          <img src="./assets/icon-sparkle.svg" width={16} height={16} alt="" />
          {PLAN_HIGHLIGHT}
        </li>
        {plan.features.map((feature) => (
          <li key={feature} className="feature">
            <img src="./assets/icon-check.svg" width={16} height={16} alt="" />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <article
      className={`plan-card${plan.featured ? ' plan-card--featured' : ''}`}
      aria-labelledby={titleId}
      style={{ '--enter-delay': `${enterDelay}s` } as CSSProperties}
    >
      {plan.badge && <span className="plan-card__badge">{plan.badge}</span>}
      {box}
    </article>
  );
}

export function PlansSection() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [bandIndex, setBandIndex] = useState(DEFAULT_BAND_INDEX);

  return (
    <section id="planos" className="n-sec plans" aria-labelledby="planos-title">
      <div ref={ref} className={`plans__in reveal${inView ? ' reveal--visible' : ''}`}>
        <div className="plans__head">
          <h2 id="planos-title" className="n-h">
            Escolha o plano ideal para seu time
          </h2>
          <BandSelect bandIndex={bandIndex} onChange={setBandIndex} />
        </div>
        {/* No mobile vira carrossel (rolagem horizontal com snap); focável para rolar pelo teclado. */}
        <div className="plans__grid" role="region" aria-label="Planos" tabIndex={0}>
          {plans.map((plan, i) => (
            <Card key={plan.id} plan={plan} bandIndex={bandIndex} enterDelay={cardEnterDelay(i, plans.length)} />
          ))}
        </div>
        <p className="n-help">
          Precisa de ajuda para escolher? <a href={SPECIALIST_URL}>Fale com um especialista</a>
        </p>
      </div>
    </section>
  );
}
