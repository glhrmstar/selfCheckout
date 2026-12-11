import type { CSSProperties } from 'react';
import { visualTags } from '../data/content';

type TagProps = {
  /** Caixa onde o selo girado cabe: [left, top, width, height] em px no quadro de 1440px. */
  box: [number, number, number, number];
  rotate: number;
  tone: 'a' | 'b';
  text: string;
  textWidth?: number;
};

function Tag({ box: [left, top, width, height], rotate, tone, text, textWidth }: TagProps) {
  return (
    <div className="vis__tagbox" style={{ left, top, width, height }}>
      <div className={`vis__tag vis__tag--${tone}`} style={{ '--rotate': `${rotate}deg` } as CSSProperties}>
        <span style={textWidth ? { width: textWidth } : undefined}>{text}</span>
      </div>
    </div>
  );
}

// Composição decorativa (celular + selos). Os mesmos argumentos aparecem em texto na FAQ e nos
// passos, então a faixa fica fora da árvore de acessibilidade, como no handoff.
export function VisualSection() {
  return (
    <section className="vis" aria-hidden="true">
      <div className="vis__in">
        <Tag box={[199, 225.7, 297.629, 254.581]} rotate={10.79} tone="a" text={visualTags.online} textWidth={190} />
        <Tag box={[225.68, 19, 301.375, 259.897]} rotate={-12.2} tone="b" text={visualTags.card} textWidth={202.614} />
        <Tag box={[936, 26, 308.272, 269.986]} rotate={15} tone="a" text={visualTags.noWaiting} textWidth={110} />
        <div className="vis__phone">
          <img src="./assets/phone-frame.webp" alt="" />
        </div>
        {/* TODO(marketing/jurídico): a tela mostra nome, foto e CRP de uma profissional real.
            Confirmar autorização de uso de imagem antes de publicar. */}
        <img className="vis__screen" src="./assets/app-screen.webp" alt="" />
        <Tag box={[953, 228, 291.095, 245.529]} rotate={-8.48} tone="b" text={visualTags.noLockIn} textWidth={130} />
      </div>
    </section>
  );
}
