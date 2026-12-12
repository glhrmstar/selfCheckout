import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { bandDiscount, bandRange, bandTotalCents } from './components/CalculatorSection';
import { cardEnterDelay } from './components/PlansSection';
import { CALC_BANDS, CALC_DEFAULT_BAND, compareRows, faq, formatBRL, plans } from './data/content';

describe('Home', () => {
  it('hero: título principal e CTA para os planos', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Contrate o benefício de saúde do seu time em minutos' }),
    ).toBeInTheDocument();
    const hero = screen.getByRole('region', { name: /Contrate o benefício/ });
    expect(within(hero).getByRole('link', { name: 'Contratar agora' })).toHaveAttribute('href', '#planos');
  });

  it('planos: um card por plano com preço, CTA de compra e benefícios', () => {
    render(<App />);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(plans.length);
    plans.forEach((plan, i) => {
      expect(within(cards[i]).getByText(formatBRL(plan.priceCents).replace(/\s/g, ' '))).toBeInTheDocument();
      expect(within(cards[i]).getByRole('link', { name: `Comprar ${plan.name}` })).toBeInTheDocument();
      expect(within(cards[i]).getAllByRole('listitem')).toHaveLength(plan.features.length);
    });
    expect(screen.getByText('Mais completo')).toBeInTheDocument();
  });

  it('cards entram com o card do centro primeiro e as pontas depois', () => {
    expect(cardEnterDelay(1, 3)).toBeLessThan(cardEnterDelay(0, 3));
    expect(cardEnterDelay(0, 3)).toBeCloseTo(cardEnterDelay(2, 3));
  });

  it('seções empilhadas: sem matchMedia nada é animado e o conteúdo fica visível', () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll('[data-stack-panel]')).toHaveLength(2);
    container.querySelectorAll<HTMLElement>('[data-stack-panel]').forEach((panel) => {
      expect(panel.style.transform).toBe('');
    });
    expect(container.querySelector('.plans__in')).toHaveClass('reveal--visible');
  });

  it('calculadora: total = preço por vida × vidas, atualiza com plano e slider', async () => {
    const user = userEvent.setup();
    render(<App />);
    const calc = screen.getByRole('region', { name: 'Quanto custa para o seu time?' });
    const [, premium] = plans;

    const total = () => calc.querySelector('.calc__total')?.textContent ?? '';
    // Faixa padrão 26-30: Care R$ 55,70 × 26 vidas.
    expect(total()).toContain(formatBRL(5570 * 26));
    expect(calc.querySelector('.calc__off')).toHaveTextContent('7% OFF');

    await user.click(within(calc).getByRole('button', { name: premium.name }));
    expect(within(calc).getByRole('button', { name: premium.name })).toHaveAttribute('aria-pressed', 'true');
    expect(total()).toContain(formatBRL(bandTotalCents(CALC_DEFAULT_BAND, premium.id)));

    const slider = within(calc).getByRole('slider', { name: 'Número de vidas' });
    expect(slider).toHaveAttribute('max', '8');
    fireEvent.change(slider, { target: { value: '0' } });
    // 5-10, Premium cheio: R$ 79,90 × 5.
    expect(total()).toContain(formatBRL(7990 * 5));
    expect(calc.querySelector('.calc__meta')).toHaveTextContent('5 a 10 vidas');
    expect(calc.querySelector('.calc__off')).toBeNull();
    expect(calc.querySelector('.calc__meta')).toHaveTextContent(formatBRL(7990).replace(/\s/g, ' '));
    expect(calc.querySelector('.calc__note')).toHaveTextContent('Você paga por 5 vidas e pode incluir até 5');
    expect(slider).toHaveAttribute('aria-valuetext', '5 a 10 vidas');
  });

  it('calculadora: tooltip da faixa aparece só ao mover o slider', () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      const calc = screen.getByRole('region', { name: 'Quanto custa para o seu time?' });
      const tip = calc.querySelector('.calc__tip');
      expect(tip).not.toHaveClass('calc__tip--visible');

      fireEvent.change(within(calc).getByRole('slider', { name: 'Número de vidas' }), { target: { value: '3' } });
      expect(tip).toHaveClass('calc__tip--visible');
      expect(tip).toHaveTextContent('21 a 25 vidas');
      expect(calc.querySelector('.calc__meta')).toHaveClass('calc__meta--hidden');

      act(() => vi.advanceTimersByTime(1000));
      expect(tip).not.toHaveClass('calc__tip--visible');
      expect(calc.querySelector('.calc__meta')).not.toHaveClass('calc__meta--hidden');
      expect(calc.querySelector('.calc__meta')).toHaveTextContent('21 a 25 vidas');
    } finally {
      vi.useRealTimers();
    }
  });

  it('faixas: 9 opções de 5 a 10 até 46 a 50, contíguas, com desconto', () => {
    expect(CALC_BANDS.map((_, i) => bandRange(i))).toEqual([
      '5 a 10', '11 a 15', '16 a 20', '21 a 25', '26 a 30', '31 a 35', '36 a 40', '41 a 45', '46 a 50',
    ]);
    expect(CALC_BANDS.map((_, i) => bandDiscount(i))).toEqual([
      null, '2,5% OFF', '5% OFF', '6% OFF', '7% OFF', '8% OFF', '9% OFF', '10% OFF', '10% OFF',
    ]);
    CALC_BANDS.slice(1).forEach((band, i) => expect(band.min).toBe(CALC_BANDS[i].max + 1));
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
