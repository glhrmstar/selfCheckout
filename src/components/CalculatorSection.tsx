import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import {
  CALC_BANDS,
  CALC_DEFAULT_BAND,
  CALC_MAX_LIVES,
  calcNote,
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

/** Tempo (ms) que o tooltip da faixa fica visível após o último movimento do slider. */
const TIP_HIDE_DELAY = 900;

/** Rótulo da faixa: "5 a 10", "11 a 15", ... */
export const bandRange = (index: number) => {
  const { min, max } = CALC_BANDS[index];
  return `${min} a ${max}`;
};

const pct = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
/** Selo de desconto da faixa ("2,5% OFF"); null na faixa de preço cheio. */
export const bandDiscount = (index: number) => {
  const { discountPct } = CALC_BANDS[index];
  return discountPct > 0 ? `${pct.format(discountPct)}% OFF` : null;
};

/** Total mensal da faixa: cobra-se o mínimo de vidas da faixa (ver calcNote). */
export const bandTotalCents = (index: number, planId: PlanId) => {
  const band = CALC_BANDS[index];
  return band.priceCents[planId] * band.min;
};

const LAST_BAND = CALC_BANDS.length - 1;

export function CalculatorSection() {
  const { ref: revealRef, inView } = useInView<HTMLDivElement>();
  const [planId, setPlanId] = useState<PlanId>('care');
  const [bandIndex, setBandIndex] = useState(CALC_DEFAULT_BAND);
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

  const handleBandChange = (value: number) => {
    setBandIndex(value);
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

  const band = CALC_BANDS[bandIndex];
  const range = bandRange(bandIndex);
  const totalCents = bandTotalCents(bandIndex, planId);
  const progress = (bandIndex / LAST_BAND) * 100;
  const note = calcNote(band);
  const discount = bandDiscount(bandIndex);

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
                <span>{range} vidas</span>
                <i aria-hidden="true" />
                {discount && (
                  <>
                    <span className="calc__off">{discount}</span>
                    <i aria-hidden="true" />
                  </>
                )}
                <span>{formatBRL(band.priceCents[planId])} por vida no mês</span>
              </p>
              <span className={`calc__tip${tipVisible ? ' calc__tip--visible' : ''}`} aria-hidden="true">
                {range} vidas
              </span>
            </div>

            <div className="calc__slider" style={{ '--progress': `${progress}%` } as CSSProperties}>
              <input
                className="calc__range"
                type="range"
                min={0}
                max={LAST_BAND}
                step={1}
                value={bandIndex}
                aria-label="Número de vidas"
                aria-valuetext={`${band.min} a ${band.max} vidas`}
                onChange={(e) => handleBandChange(Number(e.target.value))}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              />
            </div>

            <p className="calc__note">
              {note[0]}
              <br />
              {note[1]}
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
