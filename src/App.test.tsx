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
