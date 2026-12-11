import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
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

// Entrada gradual (s): espera inicial e intervalo entre os blocos da calculadora.
const STEP_BASE_DELAY = 0.1;
const STEP_STAGGER = 0.15;
const stepStyle = (i: number) => ({ '--enter-delay': `${STEP_BASE_DELAY + i * STEP_STAGGER}s` }) as CSSProperties;

const livesLabel = (n: number) => `${n} ${n === 1 ? 'vida' : 'vidas'}`;

/** Tempo (ms) que o tooltip da faixa fica visível após o último movimento do slider. */
const TIP_HIDE_DELAY = 900;

/**
 * Faixa de vidas da tabela de preços: 5-10, 11-15, ..., 46-50.
 * Valores abaixo de 5 caem na primeira faixa (5-10).
 */
export function livesBand(n: number): { min: number; max: number } {
  if (n <= 10) return { min: 5, max: 10 };
  const max = Math.ceil(n / 5) * 5;
  return { min: max - 4, max };
}

export function livesRange(n: number): string {
  const { min, max } = livesBand(n);
  return `${min}-${max}`;
}

export function CalculatorSection() {
  const { ref: revealRef, inView } = useInView<HTMLDivElement>();
  const [planId, setPlanId] = useState<PlanId>('care');
  const [lives, setLives] = useState(CALC_DEFAULT_LIVES);
  const [tipVisible, setTipVisible] = useState(false);
  const hideTimer = useRef<number | undefined>(undefined);

  const dragging = useRef(false);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const showTip = () => {
    window.clearTimeout(hideTimer.current);
    setTipVisible(true);
  };

  const scheduleHide = () => {
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setTipVisible(false), TIP_HIDE_DELAY);
  };

  const handleLivesChange = (value: number) => {
    setLives(value);
    showTip();
    // Durante o arraste a pílula fica fixa; some só depois de soltar.
    if (!dragging.current) scheduleHide();
  };

  const handlePointerDown = () => {
    dragging.current = true;
    showTip();
  };

  const handlePointerUp = () => {
    dragging.current = false;
    scheduleHide();
  };

  const plan = plans.find((p) => p.id === planId) ?? plans[0];
  const totalCents = plan.priceCents * lives;
  const progress = ((lives - CALC_MIN_LIVES) / (CALC_MAX_LIVES - CALC_MIN_LIVES)) * 100;

  return (
    <section id="calculadora" className="n-sec calc" aria-labelledby="calc-title">
      <div ref={revealRef} className={`calc__in${inView ? ' reveal--visible' : ''}`}>
        <h2 id="calc-title" className="sr-only">
          Quanto custa para o seu time?
        </h2>
        <div className="calc__box">
          <div className="calc__tabs calc__step" style={stepStyle(0)} role="group" aria-label="Plano">
            {plans.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === planId} onClick={() => setPlanId(p.id)}>
                {p.name}
              </button>
            ))}
          </div>

          <div className="calc__main calc__step" style={stepStyle(1)}>
            <p className="calc__total" aria-live="polite" aria-atomic="true">
              {formatBRL(totalCents)}
              <br />
              por mês
            </p>
          </div>

          {/* Figma: vidas, slider e nota formam um bloco com 16px entre os itens. */}
          <div className="calc__group calc__step" style={stepStyle(2)}>
            {/* A pílula percorre a largura do texto que ela oculta. */}
            <div className="calc__meta-wrap" style={{ '--ratio': progress / 100 } as CSSProperties}>
              <p className={`calc__meta${tipVisible ? ' calc__meta--hidden' : ''}`}>
                <span>{livesRange(lives)} vidas</span>
                <i aria-hidden="true" />
                <span>{formatBRL(plan.priceCents)} por vida no mês</span>
              </p>
              <span className={`calc__tip${tipVisible ? ' calc__tip--visible' : ''}`} aria-hidden="true">
                {livesRange(lives)} vidas
              </span>
            </div>

            <div className="calc__slider" style={{ '--progress': `${progress}%` } as CSSProperties}>
              <input
                className="calc__range"
                type="range"
                min={CALC_MIN_LIVES}
                max={CALC_MAX_LIVES}
                step={1}
                value={lives}
                aria-label="Número de vidas"
                aria-valuetext={livesLabel(lives)}
                onChange={(e) => handleLivesChange(Number(e.target.value))}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />
            </div>

            <p className="calc__note">
              {CALC_NOTE[0]}
              <br />
              {CALC_NOTE[1]}
            </p>
          </div>

          <a className="btn btn--primary btn--lg calc__cta calc__step" style={stepStyle(3)} href={CHECKOUT_URL}>
            Contratar agora
          </a>
        </div>
        <p className="n-more calc__step" style={stepStyle(4)}>
          Tem mais de {CALC_MAX_LIVES} colaboradores?
          <br />
          <a href={SPECIALIST_URL}>Fale com um especialista</a>
        </p>
      </div>
    </section>
  );
}
