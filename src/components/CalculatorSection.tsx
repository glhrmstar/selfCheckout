import { useState, type CSSProperties } from 'react';
import {
  CALC_DEFAULT_LIVES,
  CALC_MAX_LIVES,
  CALC_MIN_LIVES,
  CALC_NOTE,
  CHECKOUT_URL,
  formatBRL,
  plans,
  SPECIALIST_URL,
  type PlanId,
} from '../data/content';
import { useInView } from '../hooks/useInView';

const livesLabel = (n: number) => `${n} ${n === 1 ? 'vida' : 'vidas'}`;

export function CalculatorSection() {
  const [planId, setPlanId] = useState<PlanId>('care');
  const [lives, setLives] = useState(CALC_DEFAULT_LIVES);
  const { ref, inView } = useInView<HTMLDivElement>();

  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const totalCents = plan.priceCents * lives;
  const progress = ((lives - CALC_MIN_LIVES) / (CALC_MAX_LIVES - CALC_MIN_LIVES)) * 100;

  return (
    <section id="calculadora" className="n-sec calc" aria-labelledby="calc-title">
      <div ref={ref} className={`calc__in reveal${inView ? ' reveal--visible' : ''}`}>
        <h2 id="calc-title" className="sr-only">
          Quanto custa para o seu time?
        </h2>
        <div className="calc__box">
          <div className="calc__tabs" role="group" aria-label="Plano">
            {plans.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === planId} onClick={() => setPlanId(p.id)}>
                {p.name}
              </button>
            ))}
          </div>

          <div className="calc__main">
            <p className="calc__total" aria-live="polite" aria-atomic="true">
              {formatBRL(totalCents)}
              <br />
              por mês
            </p>
            <p className="calc__meta">
              <span>{livesLabel(lives)}</span>
              <i aria-hidden="true" />
              <span>{formatBRL(plan.priceCents)} por vida no mês</span>
            </p>
          </div>

          <input
            className="calc__range"
            type="range"
            min={CALC_MIN_LIVES}
            max={CALC_MAX_LIVES}
            step={1}
            value={lives}
            aria-label="Número de vidas"
            aria-valuetext={livesLabel(lives)}
            onChange={(e) => setLives(Number(e.target.value))}
            style={{ '--progress': `${progress}%` } as CSSProperties}
          />

          {CALC_NOTE && <p className="calc__note">{CALC_NOTE}</p>}

          <a className="btn btn--primary btn--lg calc__cta" href={CHECKOUT_URL}>
            Contratar agora
          </a>
        </div>
        <p className="n-more">
          Tem mais de {CALC_MAX_LIVES} colaboradores?{' '}
          <a href={SPECIALIST_URL}>Fale com um especialista e receba uma proposta sob medida</a>
        </p>
      </div>
    </section>
  );
}
