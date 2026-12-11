const PHRASE = 'Pronto para cuidar do seu time?';
// Posições do handoff (quadro de 1440px): três linhas deslocadas em diagonal.
const LINES = [
  { left: 907, top: 71 },
  { left: 720, top: 255 },
  { left: 533, top: 439 },
];

export function MarqueeSection() {
  return (
    <section className="mq" aria-label={PHRASE}>
      <div className="mq__in" aria-hidden="true">
        {LINES.map((pos) => (
          <p key={pos.top} style={pos}>
            {PHRASE}
          </p>
        ))}
      </div>
    </section>
  );
}
