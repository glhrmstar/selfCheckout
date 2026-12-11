// Conteúdo da página, extraído do Figma ("Pricing", node 11:2322).
// Textos marcados com TODO precisam de validação de Produto/Comercial antes de publicar.

export type PlanCard = {
  id: string;
  name: string;
  price: string;
  priceSuffix: string;
  ctaLabel: string;
  highlight: string;
  features: string[];
  badge?: string;
  featured?: boolean;
};

export const plans: PlanCard[] = [
  {
    id: 'care',
    name: 'Starbem Care',
    price: 'R$ 56,90',
    priceSuffix: 'por vida / mês',
    ctaLabel: 'Simular Care',
    highlight: 'Suporte emocional 24h pela Stella',
    features: [
      '1 consulta / mês com clínico geral',
      '2 sessões de psicologia / mês',
      '1 sessão de nutrição / mês',
    ],
  },
  {
    id: 'premium',
    name: 'Starbem Premium',
    price: 'R$ 75,90',
    priceSuffix: 'por vida / mês',
    ctaLabel: 'Simular Premium',
    highlight: 'Suporte emocional 24h pela Stella',
    badge: 'Mais completo',
    featured: true,
    features: [
      '2 consultas / mês em especialidade médica',
      'Acesso a +16 especialidades médicas',
      '4 sessões de psicologia / mês',
      '2 sessões de nutrição / mês',
      'Exames com preços acessíveis (via parceiro)',
    ],
  },
  {
    id: 'mind',
    name: 'Starbem Mind',
    price: 'R$ 66,40',
    priceSuffix: 'por vida / mês',
    ctaLabel: 'Simular Mind',
    highlight: 'Suporte emocional 24h pela Stella',
    features: ['8 sessões de psicologia / mês', '1 sessão de nutrição / mês'],
  },
];

export type ComparePlan = { id: string; name: string; featured?: boolean };

export const comparePlans: ComparePlan[] = [
  { id: 'care', name: 'Starbem Care' },
  { id: 'premium', name: 'Starbem Premium', featured: true },
  { id: 'mind', name: 'Starbem Mind' },
];

export type CompareRow = { label: string; values: [string, string, string] };

export const compareRows: CompareRow[] = [
  { label: 'Stella', values: ['24h de Suporte', '24h de Suporte', '24h de Suporte'] },
  { label: 'Psicologia', values: ['2 Sessões / mês', '4 Sessões / mês', '8 Sessões / mês'] },
  { label: 'Nutrição', values: ['1 Sessão / mês', '2 Sessão / mês', '1 Sessão / mês'] },
  { label: 'Consultas', values: ['1 Clínico Geral / mês', '+ 16 Especialidades', '-'] },
  { label: 'Exames', values: ['-', 'Melhores preços (via parceiro)', '-'] },
];

export type FaqItem = { question: string; answer?: string };

// TODO(produto/jurídico): o Figma só traz a resposta da primeira pergunta.
// As demais (prazo, carência, cancelamento, dependentes, pagamento) dependem de
// política comercial/contratual e não devem ser inventadas.
export const faq: FaqItem[] = [
  {
    question: 'O que é a Starbem?',
    answer:
      'A Starbem é um benefício de saúde preventiva e bem-estar: consultas online com médico, psicólogo e nutricionista de +16 especialidades, prescrição digital, Stella IA 24h e exames com desconto em nossa rede parceira. Pode ser oferecido como benefício principal ou como complemento ao plano de saúde da empresa.',
  },
  { question: 'Quanto tempo leva para contratar?' },
  { question: 'Tem carência?' },
  { question: 'Posso cancelar quando quiser?' },
  { question: 'Dependentes estão incluídos?' },
  { question: 'Como funciona o pagamento?' },
];

export const FAQ_FALLBACK_ANSWER = 'Fale com um especialista para saber os detalhes.';

export const navLinks = [
  { href: '#planos', label: 'Escolha o plano' },
  { href: '#comparar', label: 'Compare os planos' },
  { href: '#faq', label: 'Perguntas frequentes' },
];

// TODO(comercial): definir destino real do CTA "Fale com especialista" e dos botões de compra.
export const SPECIALIST_URL = '#contato';
