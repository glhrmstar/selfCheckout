import { WHATSAPP_URL } from '../data/content';

// Botão flutuante fixo no canto inferior direito (antes fazia parte da imagem do rodapé).
export function WhatsAppButton() {
  const isExternal = WHATSAPP_URL.startsWith('http');
  return (
    <a
      className="whatsapp-button"
      href={WHATSAPP_URL}
      aria-label="Fale com a Starbem pelo WhatsApp"
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <img src="./assets/icon-whatsapp.svg" width={28} height={28} alt="" />
    </a>
  );
}
