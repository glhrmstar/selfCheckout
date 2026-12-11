import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { compareRows, faq, plans } from './data/content';

describe('Página de planos', () => {
  it('renderiza título e um card por plano com preço e CTA', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Escolha o plano perfeito para sua empresa' }),
    ).toBeInTheDocument();

    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(plans.length);
    plans.forEach((plan, i) => {
      expect(within(cards[i]).getByText(plan.price)).toBeInTheDocument();
      expect(within(cards[i]).getAllByRole('listitem')).toHaveLength(plan.features.length);
    });
    expect(screen.getByText('Mais completo')).toBeInTheDocument();
  });

  it('cards entram depois do título: centro primeiro, pontas depois', () => {
    render(<App />);
    const delays = screen
      .getAllByRole('article')
      .map((card) => parseFloat(card.style.getPropertyValue('--enter-delay')));

    // Título: espera 0.3s + 0.8s de animação → termina em 1.1s; cards começam 0.2s antes.
    expect(delays[1]).toBeCloseTo(0.9);
    expect(delays[0]).toBeGreaterThan(delays[1]);
    expect(delays[2]).toBeCloseTo(delays[0]);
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
    expect(screen.getByText(faq[0].answer!)).toBeVisible();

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
