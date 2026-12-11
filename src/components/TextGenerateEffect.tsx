import { Fragment, type CSSProperties } from 'react';

type TextGenerateEffectProps = {
  /** Cada item vira uma linha (separadas por <br />). */
  lines: string[];
  /** Duração da animação de cada palavra, em segundos. */
  duration?: number;
  /** Intervalo entre o início de uma palavra e a próxima, em segundos. */
  stagger?: number;
  /** Espera antes da primeira palavra começar, em segundos. */
  delay?: number;
};

const countWords = (lines: string[]) =>
  lines.reduce((total, line) => total + line.split(' ').filter(Boolean).length, 0);

/** Tempo total (s) até a última palavra terminar de aparecer. Útil para encadear outras animações. */
export function getTextGenerateTotalDuration(lines: string[], duration = 0.5, stagger = 0.2, delay = 0) {
  const words = countWords(lines);
  return words === 0 ? 0 : delay + (words - 1) * stagger + duration;
}

// Mesmo efeito do Aceternity "Text Generate Effect" (palavras surgem com fade + blur em sequência),
// implementado só com CSS para não trazer Tailwind/motion ao projeto.
// O texto fica no DOM desde o início, então leitores de tela e SEO leem a frase completa.
export function TextGenerateEffect({ lines, duration = 0.5, stagger = 0.2, delay = 0 }: TextGenerateEffectProps) {
  let index = 0;

  return (
    <span className="text-generate">
      {lines.map((line, lineIndex) => (
        <Fragment key={lineIndex}>
          {lineIndex > 0 && (
            <>
              {' '}
              <br />
            </>
          )}
          {line
            .split(' ')
            .filter(Boolean)
            .map((word, wordIndex) => {
              const style: CSSProperties = {
                animationDuration: `${duration}s`,
                animationDelay: `${delay + index++ * stagger}s`,
              };
              return (
                <Fragment key={wordIndex}>
                  {wordIndex > 0 && ' '}
                  <span className="text-generate__word" style={style}>
                    {word}
                  </span>
                </Fragment>
              );
            })}
        </Fragment>
      ))}
    </span>
  );
}
