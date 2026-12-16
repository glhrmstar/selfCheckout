import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { cardEnterDelay } from './components/PlansSection';
import {
  bandDiscount,
  bandRange,
  bandTotalCents,
  compareRows,
  DEFAULT_BAND_INDEX,
  faq,
  formatBRL,
  heroChips,
  LIVES_BANDS,
  plans,
} from './data/content';

/** Intl usa espaço não separável em "R$ 1,00"; o DOM do teste compara com espaço comum. */
const brl = (cents: number) => formatBRL(cents).replace(/\s/g, ' ');

describe('Home', () => {
  it('hero: título principal, selos e CTA para os planos', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Contrate o benefício de saúde do seu time em minutos' }),
    ).toBeInTheDocument();
    const hero = screen.getByRole('region', { name: /Contrate o benefício/ });
    expect(within(hero).getByRole('link', { name: 'Contratar agora' })).toHaveAttribute('href', '#planos');
    heroChips.flat().forEach((chip) => expect(within(hero).getByText(chip)).toBeInTheDocument());
    expect(within(hero).getByRole('img')).toHaveAttribute('src', './assets/hero.webp');
  });

  it('planos: um card por plano com valor por vida e total da faixa padrão, CTA e benefícios', () => {
    render(<App />);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(plans.length);
    const band = LIVES_BANDS[DEFAULT_BAND_INDEX];
    plans.forEach((plan, i) => {
      expect(within(cards[i]).getByText(brl(band.priceCents[plan.id]))).toBeInTheDocument();
      expect(within(cards[i]).getByText(brl(bandTotalCents(DEFAULT_BAND_INDEX, plan.id)))).toBeInTheDocument();
      expect(within(cards[i]).getByRole('link', { name: `Contratar ${plan.name}` })).toBeInTheDocument();
      // Benefícios + a linha da Stella.
      expect(within(cards[i]).getAllByRole('listitem')).toHaveLength(plan.features.length + 1);
    });
    expect(screen.getByText('Mais completo')).toBeInTheDocument();
  });

  it('planos: o seletor de vidas atualiza valores, desconto e nota', async () => {
    const user = userEvent.setup();
    render(<App />);
    const plansSection = screen.getByRole('region', { name: 'Escolha o plano ideal para seu time' });
    const select = within(plansSection).getByRole('combobox', { name: 'Número de vidas' });
    const [care, premium] = plans;
    const premiumCard = within(plansSection).getAllByRole('article')[1];

    // Padrão 21 a 25: Premium R$ 75,10 × 21 vidas, 6% de desconto.
    expect(select).toHaveDisplayValue('21 a 25 vidas · 6% de desconto');
    expect(within(select).getByRole('option', { name: '5 a 10 vidas' })).toBeInTheDocument();
    expect(plansSection.querySelector('.band__current .band__off')).toHaveTextContent('6% de desconto');
    expect(within(premiumCard).getByText(brl(7510 * 21))).toBeInTheDocument();
    expect(select).toHaveAccessibleDescription(
      'Você paga por 21 vidas e pode incluir até 4 colaboradores, sem custo adicional.',
    );

    await user.selectOptions(select, '0');
    // 5 a 10, preço cheio: sem selo de desconto.
    expect(plansSection.querySelector('.band__current .band__off')).toBeNull();
    expect(within(premiumCard).getByText(brl(premium.priceCents))).toBeInTheDocument();
    expect(within(premiumCard).getByText(brl(7990 * 5))).toBeInTheDocument();
    expect(within(within(plansSection).getAllByRole('article')[0]).getByText(brl(care.priceCents * 5))).toBeInTheDocument();
    expect(select).toHaveAccessibleDescription(
      'Você paga por 5 vidas e pode incluir até 5 colaboradores, sem custo adicional.',
    );
  });

  it('cards entram com o card do centro primeiro e as pontas depois', () => {
    expect(cardEnterDelay(1, 3)).toBeLessThan(cardEnterDelay(0, 3));
    expect(cardEnterDelay(0, 3)).toBeCloseTo(cardEnterDelay(2, 3));
  });

  it('sem calculadora nem marquee', () => {
    render(<App />);
    expect(screen.queryByRole('region', { name: 'Quanto custa para o seu time?' })).toBeNull();
    expect(screen.queryByRole('slider')).toBeNull();
    expect(screen.queryByText('Pronto para cuidar do seu time?')).toBeNull();
  });

  it('seção final: título, CTA e celular, logo antes do rodapé', () => {
    const { container } = render(<App />);
    const visual = screen.getByRole('region', { name: 'Contrate online' });
    expect(within(visual).getByText('Sem carência e seus colaboradores já podem usar')).toBeInTheDocument();
    expect(within(visual).getByRole('link', { name: 'Contratar agora' })).toHaveAttribute('href', '#planos');
    expect(visual).toHaveClass('vis--visible');
    expect(container.querySelector('main')?.lastElementChild).toBe(visual);
    expect(visual.previousElementSibling).toBe(container.querySelector('#faq'));
  });

  it('comparativo vem logo depois dos planos', () => {
    const { container } = render(<App />);
    expect(container.querySelector('#planos')?.nextElementSibling).toBe(container.querySelector('#comparar'));
    // Carrossel dos cards (no mobile) é rolável pelo teclado.
    expect(screen.getByRole('region', { name: 'Planos' })).toHaveAttribute('tabindex', '0');
  });

  it('seções empilhadas: sem matchMedia nada é animado e o conteúdo fica visível', () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll('[data-stack-panel]')).toHaveLength(2);
    container.querySelectorAll<HTMLElement>('[data-stack-panel]').forEach((panel) => {
      expect(panel.style.transform).toBe('');
    });
    expect(container.querySelector('.plans__in')).toHaveClass('reveal--visible');
  });

  it('faixas: 9 opções de 5 a 10 até 46 a 50, contíguas, com desconto', () => {
    expect(LIVES_BANDS.map((_, i) => bandRange(i))).toEqual([
      '5 a 10', '11 a 15', '16 a 20', '21 a 25', '26 a 30', '31 a 35', '36 a 40', '41 a 45', '46 a 50',
    ]);
    expect(LIVES_BANDS.map((_, i) => bandDiscount(i))).toEqual([
      null,
      '2,5% de desconto',
      '5% de desconto',
      '6% de desconto',
      '7% de desconto',
      '8% de desconto',
      '9% de desconto',
      '10% de desconto',
      '10% de desconto',
    ]);
    LIVES_BANDS.slice(1).forEach((band, i) => expect(band.min).toBe(LIVES_BANDS[i].max + 1));
  });

  it('mostra o botão flutuante do WhatsApp', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /WhatsApp/ })).toHaveClass('whatsapp-button');
  });

  it('rodapé: links externos e responsáveis técnicos em acordeão no mobile', async () => {
    const user = userEvent.setup();
    render(<App />);
    const footer = screen.getByRole('contentinfo');

    expect(within(footer).getByRole('link', { name: 'Aviso de Privacidade' })).toHaveAttribute(
      'href',
      'https://starbem.app/aviso-de-privacidade',
    );
    expect(within(footer).getByRole('link', { name: /Reclame Aqui/ })).toHaveAttribute('target', '_blank');

    const toggle = within(footer).getByRole('button', { name: 'Responsáveis técnicos' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(within(footer).queryByText('CRM 143103 SP')).not.toBeVisible();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(within(footer).getByText('CRM 143103 SP')).toBeVisible();
  });

  it('renderiza a tabela comparativa com todas as linhas', () => {
    render(<App />);
    const table = screen.getByRole('table');
    compareRows.forEach((row) => {
      expect(within(table).getByRole('rowheader', { name: row.label })).toBeInTheDocument();
    });
    expect(within(table).getAllByRole('link', { name: /^Contratar/ })).toHaveLength(3);
  });

  it('FAQ: primeiro item aberto e alterna ao clicar', async () => {
    const user = userEvent.setup();
    render(<App />);

    const first = screen.getByRole('button', { name: faq[0].question });
    const second = screen.getByRole('button', { name: faq[1].question });

    expect(first).toHaveAttribute('aria-expanded', 'true');
    expect(second).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByText(faq[0].answer)).toBeVisible();

    await user.click(second);
    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(second).toHaveAttribute('aria-expanded', 'true');

    await user.click(second);
    expect(second).toHaveAttribute('aria-expanded', 'false');
  });

  it('menu mobile abre e fecha', async () => {
    const user = userEvent.setup();
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Abrir menu' });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('navigation', { name: /mobile/ })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Fechar menu' }));
    expect(screen.queryByRole('navigation', { name: /mobile/ })).not.toBeInTheDocument();
  });
});
