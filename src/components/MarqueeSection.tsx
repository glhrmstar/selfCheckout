const PHRASE = 'Pronto para cuidar do seu time?';

type Direction = 'right' | 'left';

// 1ª e 3ª linhas: esquerda → direita; 2ª: direita → esquerda.
const ROWS: Direction[] = ['right', 'left', 'right'];
// Cada grupo repete a frase o bastante para ser mais largo que a tela; a trilha tem 2 grupos
// idênticos e anda exatamente a largura de um grupo, então o loop não tem emenda visível.
const PHRASES_PER_GROUP = 3;

function Group({ hidden }: { hidden?: boolean }) {
  return (
    <div className="mq__group" aria-hidden={hidden || undefined}>
      {Array.from({ length: PHRASES_PER_GROUP }, (_, i) => (
        <span key={i}>{PHRASE}</span>
      ))}
    </div>
  );
}

// Faixa com o texto em loop (CSS puro, sem dependência). O texto lido por leitores de tela é só o
// aria-label; as linhas animadas são decorativas.
export function MarqueeSection() {
  return (
    <section className="mq" aria-label={PHRASE}>
      <div className="mq__rows" aria-hidden="true">
        {ROWS.map((direction, i) => (
          <div key={i} className="mq__row">
            <div className={`mq__track mq__track--${direction}`}>
              <Group />
              <Group hidden />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
