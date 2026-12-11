# Starbem — Página de planos (Pricing)

Implementação da página de planos a partir do Figma
[`Pricing` › Section 1](https://www.figma.com/design/S1CNberw8u5pG32k0XHokf/Pricing?node-id=11-2322).

Seções: header (com menu mobile), cards de planos, tabela comparativa, FAQ (accordion) e rodapé.

## Stack

- React 19 + TypeScript + Vite
- CSS puro com tokens do Figma em `src/styles.css` (sem Tailwind)
- Vitest + Testing Library

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build    # gera dist/ (build estático, base relativa)
```

## Estrutura

```
src/
  data/content.ts      # todo o conteúdo (planos, comparativo, FAQ, links)
  components/          # Header, PricingSection, CompareSection, FaqSection, Footer, Logo
  styles.css           # tokens + estilos (breakpoints 960px e 600px)
public/assets/         # SVGs e imagem exportados do Figma
```

## Pendências antes de publicar

Itens que vêm do próprio design e precisam de validação (marcados com `TODO` no código):

- **Nomes dos cards**: os 3 cards se chamam "Starbem Care" e o CTA é sempre "Comprar Starbem Care",
  mas a tabela comparativa usa Care / Premium / Mind. Os preços dos cards também não estão
  associados explicitamente a cada plano.
- **Benefícios duplicados** no card "Mais completo" (Clínico Geral, Psicologia e Nutrição aparecem 2x).
- **"/ por vida no mês"**: confirmar a copy (provavelmente "por vida/mês").
- **FAQ**: o Figma só traz a resposta de "O que é a Starbem?". As demais (prazo, carência,
  cancelamento, dependentes, pagamento) mostram um texto genérico até Produto/Jurídico definirem.
- **CTAs**: todos apontam para `#contato` (`SPECIALIST_URL`), ainda sem destino real.
- **Rodapé**: no Figma é uma imagem estática; aqui também, então os links não são clicáveis.
  Trocar pelo rodapé componentizado do site.
- **Tabela comparativa no mobile**: o frame mobile do Figma não tem layout definido para ela;
  foi implementada com scroll horizontal.
