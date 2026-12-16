import { heroChips } from '../data/content';
import { TextGenerateEffect } from './TextGenerateEffect';

// Frase corrida: a quebra vem da largura do título (486px no desktop), como no Figma 27:3222.
const TITLE_LINES = ['Contrate o benefício de saúde do seu time em minutos'];

// Título sobe com fade + blur; subtítulo, selos e botão entram logo em seguida (ver .hero__enter no CSS).
// À direita, a foto (no mobile ela vem em cima do texto).
export function HeroSection() {
  return (
    <section id="inicio" className="n-sec hero" aria-labelledby="hero-title">
      <div className="hero__txt">
        <div className="n-head">
          <h1 id="hero-title" className="n-h">
            <TextGenerateEffect lines={TITLE_LINES} duration={0.8} stagger={0} delay={0.2} />
          </h1>
          <p className="n-sub hero__enter" style={{ animationDelay: '0.6s' }}>
            Seus colaboradores podem agendar a primeira consulta no mesmo dia em que recebem o link de ativação
          </p>
        </div>
        <ul className="hero__chips hero__enter" style={{ animationDelay: '0.7s' }} aria-label="Vantagens">
          {heroChips.map((row) => (
            <li key={row.join()} className="hero__chip-row">
              {row.map((chip) => (
                <span key={chip} className="hero__chip">
                  {chip}
                </span>
              ))}
            </li>
          ))}
        </ul>
        <a className="btn btn--primary btn--lg hero__enter" style={{ animationDelay: '0.8s' }} href="#planos">
          Contratar agora
        </a>
      </div>
      <div className="hero__vis hero__enter" style={{ animationDelay: '0.4s' }}>
        <img
          src="./assets/hero.webp"
          alt="Pessoa de avental sorri olhando o celular em uma padaria"
          fetchPriority="high"
        />
      </div>
    </section>
  );
}
