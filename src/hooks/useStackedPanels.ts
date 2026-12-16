import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Seções empilhadas em modo "cortina" (GSAP ScrollTrigger, sem loop): ao rolar, o painel atual
 * sobe e sai da tela, revelando o próximo [data-stack-panel], que fica parado embaixo dele.
 *
 * Como funciona: enquanto o fim do painel anterior vai do pé ao topo da tela, o próximo painel é
 * deslocado para cima na mesma medida que a rolagem o traria (y: -altura da tela → 0, scrub sem
 * easing). Assim ele parece parado no topo, e o anterior (z-index maior) passa por cima.
 *
 * - Não altera o layout (só transform): âncoras como #calculadora continuam certas.
 * - O painel revelado precisa ter pelo menos uma tela (CSS), para não sobrar vão durante a revelação.
 *   O primeiro painel (Planos) pode ser menor: ele só sai da tela.
 * - Painéis ocultos por CSS (ex.: comparativo no mobile) são ignorados.
 * - Com "reduzir movimento" (ou sem matchMedia, como no jsdom) nada é animado.
 */
export function useStackedPanels(containerRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window.matchMedia !== 'function') return;
    // Registrar aqui (e não no topo do módulo): o ScrollTrigger usa matchMedia ao ser registrado.
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();
    // A condição "mobile" não é usada no callback: ela só faz o efeito ser refeito ao cruzar 760px,
    // onde o comparativo aparece/some (display: none no CSS).
    mm.add({ motion: '(prefers-reduced-motion: no-preference)', mobile: '(max-width: 760px)' }, (ctx) => {
      if (!ctx.conditions?.motion) return;
      // Painéis ocultos (display: none) não entram na cortina.
      const panels = gsap.utils
        .toArray<HTMLElement>('[data-stack-panel]', container)
        .filter((panel) => panel.getClientRects().length > 0);

      // Painel anterior por cima do seguinte.
      panels.forEach((panel, i) => gsap.set(panel, { zIndex: panels.length - i }));

      panels.slice(1).forEach((panel, i) => {
        const previous = panels[i];
        gsap.fromTo(
          panel,
          { y: () => -window.innerHeight },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: previous,
              start: 'bottom bottom',
              end: 'bottom top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    });

    return () => mm.revert();
  }, [containerRef]);
}
