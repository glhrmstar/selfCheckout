import { useId, useState } from 'react';
import { faq, FAQ_FALLBACK_ANSWER } from '../data/content';
import { useInView } from '../hooks/useInView';

export function FaqSection() {
  // Primeiro item aberto, como no Figma.
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-title">
      <div ref={ref} className={`container reveal${inView ? ' reveal--visible' : ''}`}>
        <h2 id="faq-title" className="section__title">
          Perguntas frequentes
        </h2>
        <div className="faq__list">
          {faq.map((item, index) => {
            const isOpen = openIndex === index;
            const buttonId = `${baseId}-q${index}`;
            const panelId = `${baseId}-a${index}`;
            return (
              <div key={item.question} className="faq__item">
                <h3 className="faq__heading">
                  <button
                    id={buttonId}
                    type="button"
                    className="faq__question"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>
                    <img
                      src={isOpen ? './assets/icon-minus.svg' : './assets/icon-plus.svg'}
                      width={24}
                      height={24}
                      alt=""
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq__answer"
                  hidden={!isOpen}
                >
                  <p>{item.answer ?? FAQ_FALLBACK_ANSWER}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
