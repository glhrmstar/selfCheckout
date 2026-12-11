import { useEffect, useRef, useState } from 'react';

type UseInViewOptions = {
  /** Fração do elemento que precisa estar visível para disparar (0 a 1). */
  threshold?: number;
  /** Margem do viewport, como em CSS (ex.: '0px 0px -10% 0px' dispara um pouco antes do fim da tela). */
  rootMargin?: string;
};

/**
 * Retorna `true` a partir da primeira vez que o elemento entra na tela e para de observar (dispara uma vez só).
 * Sem suporte a IntersectionObserver (navegadores antigos, jsdom), considera visível de imediato
 * para o conteúdo nunca ficar escondido.
 *
 * Padrão: dispara quando o topo do elemento passa de 75% da altura da tela (rootMargin corta 25% de baixo),
 * ou seja, depois que a pessoa já rolou um pouco para dentro da seção, e não assim que ela encosta na borda.
 */
export function useInView<T extends Element>({
  threshold = 0,
  rootMargin = '0px 0px -25% 0px',
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [inView, threshold, rootMargin]);

  return { ref, inView };
}
