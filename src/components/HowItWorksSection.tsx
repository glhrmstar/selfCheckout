import { steps } from '../data/content';
import { useInView } from '../hooks/useInView';

export function HowItWorksSection() {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="como-funciona" className="n-sec how" aria-labelledby="como-title">
      <div ref={ref} className={`how__in reveal${inView ? ' reveal--visible' : ''}`}>
        <div className="how__steps">
          <h2 id="como-title" className="n-h">
            Como funciona
          </h2>
          <ol>
            {steps.map((step, i) => (
              <li key={step.title} className="how__step">
                <span className="how__n" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="how__title">{step.title}</h3>
                  <p className="how__desc">
                    {step.description}
                    {step.link && (
                      <>
                        {' '}
                        <a href={step.link.href}>{step.link.label}</a>
                      </>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="how__img">
          <img
            src="./assets/como-funciona.webp"
            width={442}
            height={660}
            loading="lazy"
            alt="Celular sobre a mesa com o app da Starbem aberto na lista de especialidades"
          />
          <a className="btn btn--primary btn--lg" href="#planos">
            Contratar agora
          </a>
        </div>
      </div>
    </section>
  );
}
