import type { CSSProperties } from 'react';
import { heroChips } from '../data/content';
import { useInView } from '../hooks/useInView';

// Mesmos textos dos selos do hero.
const [[CARD, NO_WAITING], [ONLINE, NO_LOCK_IN]] = heroChips;

type TagProps = {
  /** Caixa onde o card girado cabe: [left, top, width, height] em px dentro do grupo. */
  box: [number, number, number, number];
  rotate: number;
  tone: 'a' | 'b';
  text: string;
  textWidth: number;
  delay: number;
};

function Tag({ box: [left, top, width, height], rotate, tone, text, textWidth, delay }: TagProps) {
  return (
    <div className="vis__tagbox vis__enter" style={{ left, top, width, height, animationDelay: `${delay}s` }}>
      <div className={`vis__tag vis__tag--${tone}`} style={{ '--rotate': `${rotate}deg` } as CSSProperties}>
        <span style={{ width: textWidth }}>{text}</span>
      </div>
    </div>
  );
}

// Última seção antes do rodapé, com uma tela de altura: texto e botão em cima, celular embaixo,
// cortado pelo rodapé, com cards girados dos lados só no desktop. A entrada começa quando a seção aparece na tela.
export function VisualSection() {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section ref={ref} className={`vis${inView ? ' vis--visible' : ''}`} aria-labelledby="visual-title">
      <div className="n-head vis__enter">
        <h2 id="visual-title" className="n-h">
          Contrate online
        </h2>
        <p className="n-sub">Sem carência e seus colaboradores já podem usar</p>
      </div>
      <a className="btn btn--primary btn--lg vis__enter" style={{ animationDelay: '0.15s' }} href="#planos">
        Contratar agora
      </a>
      {/* iPhone desenhado em CSS (nítido em qualquer escala): aro metálico, borda preta,
          botões laterais e Dynamic Island por cima da captura da tela. Decorativo. */}
      <div className="vis__stage vis__enter" style={{ animationDelay: '0.3s' }} aria-hidden="true">
        <div className="vis__tags vis__tags--left">
          <Tag box={[0, 226, 298, 255]} rotate={10.79} tone="a" text={ONLINE} textWidth={190} delay={0.45} />
          <Tag box={[27, 19, 301, 260]} rotate={-12.2} tone="b" text={CARD} textWidth={203} delay={0.55} />
        </div>
        <div className="vis__tags vis__tags--right">
          <Tag box={[0, 26, 308, 270]} rotate={15} tone="a" text={NO_WAITING} textWidth={110} delay={0.5} />
          <Tag box={[17, 228, 291, 246]} rotate={-8.48} tone="b" text={NO_LOCK_IN} textWidth={130} delay={0.6} />
        </div>
        <div className="vis__device">
          <span className="vis__btn vis__btn--action" />
          <span className="vis__btn vis__btn--vol-up" />
          <span className="vis__btn vis__btn--vol-down" />
          <span className="vis__btn vis__btn--power" />
          <div className="vis__bezel">
            {/* TODO(marketing/jurídico): a tela mostra nome, foto e CRP de uma profissional real.
                Confirmar autorização de uso de imagem antes de publicar. */}
            <img className="vis__screen" src="./assets/app-screen.webp" alt="" width={341} height={741} decoding="async" />
            <span className="vis__island" />
          </div>
        </div>
      </div>
    </section>
  );
}
