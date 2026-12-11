// No Figma o rodapé é uma imagem estática ("image 34").
// TODO(design/front): substituir pelo rodapé componentizado do site para ter links clicáveis.
export function Footer() {
  return (
    <footer className="footer">
      <img
        src="./assets/footer.png"
        width={1456}
        height={419}
        alt="Rodapé Starbem: responsáveis técnicos, canais de atendimento e reputação Reclame Aqui."
      />
    </footer>
  );
}
