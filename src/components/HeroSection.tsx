import { TextGenerateEffect } from './TextGenerateEffect';

const TITLE_LINES = ['Contrate o benefício de', 'saúde do seu time em minutos'];

// Título sobe com fade + blur; subtítulo e botão entram logo em seguida (ver .hero__enter no CSS).
export function HeroSection() {
  return (
    <section id="inicio" className="n-sec hero" aria-labelledby="hero-title">
      <div className="n-head">
        <h1 id="hero-title" className="n-h">
          <TextGenerateEffect lines={TITLE_LINES} duration={0.8} stagger={0} delay={0.2} />
        </h1>
        <p className="n-sub hero__enter" style={{ animationDelay: '0.6s' }}>
          Seus colaboradores podem agendar a primeira consulta no mesmo dia em que recebem o link de ativação
        </p>
      </div>
      <a className="btn btn--primary btn--lg hero__enter" style={{ animationDelay: '0.8s' }} href="#planos">
        Contratar agora
      </a>
    </section>
  );
}
