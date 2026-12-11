// Reproduz o componente PRINCIPAL_degrade do Figma (145x38): estrela + texto em SVG separados.
export function Logo() {
  return (
    <span className="logo" role="img" aria-label="Starbem">
      <img className="logo__star" src="./assets/logo-star.svg" alt="" />
      <img className="logo__text" src="./assets/logo-text.svg" alt="" />
    </span>
  );
}
