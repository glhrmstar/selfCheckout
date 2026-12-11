import { useInView } from '../hooks/useInView';

export function StatementSection() {
  const { ref, inView } = useInView<HTMLParagraphElement>();
  return (
    <section className="n-sec statement" data-stack-panel>
      <p ref={ref} className={`statement__text reveal${inView ? ' reveal--visible' : ''}`}>
        Cuidar da saúde nunca foi tão simples.
      </p>
    </section>
  );
}
