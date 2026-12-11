import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { livesRange } from './components/CalculatorSection';
import { cardEnterDelay } from './components/PlansSection';
import { CALC_DEFAULT_LIVES, compareRows, faq, formatBRL, plans } from './data/content';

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
    const [care, premium] = plans;

    const total = () => calc.querySelector('.calc__total')?.textContent ?? '';
    expect(total()).toContain(formatBRL(care.priceCents * CALC_DEFAULT_LIVES));

    await user.click(within(calc).getByRole('button', { name: premium.name }));
    expect(within(calc).getByRole('button', { name: premium.name })).toHaveAttribute('aria-pressed', 'true');
    expect(total()).toContain(formatBRL(premium.priceCents * CALC_DEFAULT_LIVES));

    const slider = within(calc).getByRole('slider', { name: 'Número de vidas' });
    fireEvent.change(slider, { target: { value: '1' } });
    expect(total()).toContain(formatBRL(premium.priceCents));
    expect(calc.querySelector('.calc__meta')).toHaveTextContent('5-10 vidas');
    expect(slider).toHaveAttribute('aria-valuetext', '1 vida');
  });

  it('calculadora: tooltip da faixa aparece só ao mover o slider', () => {
    vi.useFakeTimers();
    try {
      render(<App />);
      const calc = screen.getByRole('region', { name: 'Quanto custa para o seu time?' });
      const tip = calc.querySelector('.calc__tip');
      expect(tip).not.toHaveClass('calc__tip--visible');

      fireEvent.change(within(calc).getByRole('slider', { name: 'Número de vidas' }), { target: { value: '23' } });
      expect(tip).toHaveClass('calc__tip--visible');
      expect(tip).toHaveTextContent('21-25 vidas');
      expect(calc.querySelector('.calc__meta')).toHaveClass('calc__meta--hidden');

      act(() => vi.advanceTimersByTime(1000));
      expect(tip).not.toHaveClass('calc__tip--visible');
      expect(calc.querySelector('.calc__meta')).not.toHaveClass('calc__meta--hidden');
      expect(calc.querySelector('.calc__meta')).toHaveTextContent('21-25 vidas');
    } finally {
      vi.useRealTimers();
    }
  });

  it('livesRange: faixas de 5-10 até 46-50', () => {
    expect([1, 5, 10, 11, 15, 16, 40, 41, 46, 50].map(livesRange)).toEqual([
      '5-10', '5-10', '5-10', '11-15', '11-15', '16-20', '36-40', '41-45', '46-50', '46-50',
    ]);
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
