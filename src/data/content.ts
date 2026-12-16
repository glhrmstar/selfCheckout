// Conteúdo da home, a partir do handoff "Self Checkout · Handoff" (artefato claude.ai, home nova).
// Textos marcados com TODO precisam de validação de Produto/Comercial/Jurídico antes de publicar.

export type PlanId = 'care' | 'premium' | 'mind';

export type Plan = {
  id: PlanId;
  name: string;
  /** Valor base por vida no mês (preço cheio, faixa 5 a 10), em centavos. */
  priceCents: number;
  features: string[];
  badge?: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: 'care',
    name: 'Starbem Care',
    priceCents: 5990,
    features: [
      '2 Sessões / mês com Psicologia',
      '1 Sessão / mês com Nutrição',
      '1 Consulta / mês com Clínico Geral',
    ],
  },
  {
    id: 'premium',
    name: 'Starbem Premium',
    priceCents: 7990,
    badge: 'Mais completo',
    featured: true,
    features: [
      '2 Consultas / mês com especialidade médica',
      'Acesso a +16 especialidades médicas',
      '4 Sessões / mês com Psicologia',
      '2 Sessões / mês com Nutrição',
      'Exames com preços acessíveis (via parceiro)',
    ],
  },
  {
    id: 'mind',
    name: 'Starbem Mind',
    priceCents: 6990,
    features: ['8 Sessões / mês com Psicologia', '1 Sessão / mês com Nutrição'],
  },
];

export const PLAN_HIGHLIGHT = '24h de suporte emocional Stella';
export const PRICE_SUFFIX = '/ por vida no mês';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatBRL = (cents: number) => brl.format(cents / 100);

// Faixas de vidas (seletor da seção de planos)
export type LivesBand = {
  min: number;
  max: number;
  /** Desconto sobre a 1ª faixa, em %; 0 = preço cheio. */
  discountPct: number;
  /** Valor por vida no mês nesta faixa, em centavos. */
  priceCents: Record<PlanId, number>;
};

// Tabela de preços por faixa de vidas (desconto progressivo sobre a 1ª faixa; 41-45 e 46-50 iguais).
export const LIVES_BANDS: LivesBand[] = [
  { min: 5, max: 10, discountPct: 0, priceCents: { care: 5990, premium: 7990, mind: 6990 } },
  { min: 11, max: 15, discountPct: 2.5, priceCents: { care: 5840, premium: 7790, mind: 6815 } },
  { min: 16, max: 20, discountPct: 5, priceCents: { care: 5690, premium: 7590, mind: 6640 } },
  { min: 21, max: 25, discountPct: 6, priceCents: { care: 5630, premium: 7510, mind: 6570 } },
  { min: 26, max: 30, discountPct: 7, priceCents: { care: 5570, premium: 7430, mind: 6500 } },
  { min: 31, max: 35, discountPct: 8, priceCents: { care: 5510, premium: 7350, mind: 6430 } },
  { min: 36, max: 40, discountPct: 9, priceCents: { care: 5450, premium: 7270, mind: 6360 } },
  { min: 41, max: 45, discountPct: 10, priceCents: { care: 5390, premium: 7190, mind: 6290 } },
  { min: 46, max: 50, discountPct: 10, priceCents: { care: 5390, premium: 7190, mind: 6290 } },
];
export const LIVES_MAX = LIVES_BANDS[LIVES_BANDS.length - 1].max;
/** Faixa inicial do seletor: 21 a 25 vidas (a mesma do handoff). */
export const DEFAULT_BAND_INDEX = 3;

/** Rótulo da faixa: "5 a 10", "11 a 15", ... */
export const bandRange = (index: number) => {
  const { min, max } = LIVES_BANDS[index];
  return `${min} a ${max}`;
};

const pct = new Intl.NumberFormat('pt-BR', { maximumFractionDigits: 1 });
/** Desconto da faixa ("2,5% de desconto"); null na faixa de preço cheio. */
export const bandDiscount = (index: number) => {
  const { discountPct } = LIVES_BANDS[index];
  return discountPct > 0 ? `${pct.format(discountPct)}% de desconto` : null;
};

/** Total mensal do plano na faixa: cobra-se o mínimo de vidas da faixa (ver bandNote). */
export const bandTotalCents = (index: number, planId: PlanId) => {
  const band = LIVES_BANDS[index];
  return band.priceCents[planId] * band.min;
};

// TODO(produto/comercial): regra não consta na tabela de preços — hoje cobra-se o mínimo da faixa
// e o restante até o máximo entra sem custo. Validar antes de publicar.
export const bandNote = (index: number) => {
  const { min, max } = LIVES_BANDS[index];
  return `Você paga por ${min} vidas e pode incluir até ${max - min} colaboradores, sem custo adicional.`;
};

// Selos do hero. "Sem fidelidade" segue a FAQ ("Não há fidelidade", aviso prévio de 60 dias).
// TODO(jurídico): validar "Sem fidelidade" com o contrato.
export const heroChips = [
  ['Contratação 100% online', 'Pague com o cartão de crédito'],
  ['Sem carência', 'Sem fidelidade'],
] as const;

export const STATEMENT = 'O benefício que seus colaboradores merecem';

export type Step = {
  title: string;
  description: string;
  /** Trecho final da descrição que vira link para os planos. */
  linkText?: string;
};

export const steps: Step[] = [
  {
    // TODO(produto): título do handoff; a calculadora virou o seletor de vidas dos planos.
    title: 'Use a calculadora',
    description: 'Escolha o plano e o número de colaboradores e',
    linkText: 'veja o valor na hora.',
  },
  { title: 'Informe o CNPJ e pague no cartão', description: 'Sua empresa já fica cadastrada.' },
  { title: 'Receba o link de ativação', description: 'Ele é liberado após a aprovação do pagamento.' },
  {
    title: 'Seu time começa a usar',
    description: 'Cada colaborador agenda a primeira consulta no mesmo dia, sem carência.',
  },
];

export type ComparePlan = { id: PlanId; name: string; featured?: boolean };

export const comparePlans: ComparePlan[] = plans.map(({ id, name, featured }) => ({ id, name, featured }));

export type CompareRow = { label: string; values: [string, string, string] };

export const compareRows: CompareRow[] = [
  { label: 'Stella', values: ['24h de Suporte', '24h de Suporte', '24h de Suporte'] },
  { label: 'Psicologia', values: ['2 Sessões / mês', '4 Sessões / mês', '8 Sessões / mês'] },
  { label: 'Nutrição', values: ['1 Sessão / mês', '2 Sessões / mês', '1 Sessão / mês'] },
  { label: 'Consultas', values: ['1 Clínico Geral / mês', '+ 16 Especialidades', '-'] },
  {
    label: 'Exames',
    values: ['Melhores preços\n(via parceiro)', 'Melhores preços\n(via parceiro)', 'Melhores preços\n(via parceiro)'],
  },
];

export type FaqItem = { question: string; answer: string };

// Textos enviados pelo time (dez/2026). TODO(jurídico): validar cancelamento/aviso prévio e
// dependentes com o contrato antes de publicar.
export const faq: FaqItem[] = [
  {
    question: 'Quanto tempo leva para contratar?',
    answer:
      'Em média 5 minutos: escolha o plano, informe o CNPJ e o pagamento, e sua empresa já está cadastrada. A ativação da equipe depende da aprovação do pagamento.',
  },
  {
    question: 'Tem carência?',
    answer:
      'Não. Zero carência. O colaborador já pode agendar a primeira consulta no mesmo dia em que recebe o link de ativação.',
  },
  {
    question: 'Como é calculado o valor?',
    answer:
      'O valor é por colaborador, por mês, e varia conforme o plano e o número de colaboradores. Escolha a faixa de vidas na seção de planos para ver o valor exato para a sua empresa.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer:
      'O pagamento é feito exclusivamente via cartão de crédito, com cobrança mensal recorrente. Para cancelar, basta dar aviso prévio de 60 dias.',
  },
  {
    question: 'Posso cancelar quando quiser?',
    answer: 'Sim. Basta avisar com 60 dias de antecedência. Não há fidelidade.',
  },
  {
    question: 'Como meus colaboradores começam a usar?',
    answer:
      'Assim que o pagamento é aprovado, enviamos um email com o link de acesso ao portal do RH onde você poderá cadastrar seus colaboradores. Assim que cadastrados, eles receberão um link para ativação de conta onde já poderão criar seus acessos e agendar a primeira consulta, sem carência.',
  },
  {
    question: 'Dependentes estão incluídos?',
    answer:
      'Dependentes não estão incluídos automaticamente no plano. Se o colaborador quiser adicionar um dependente, pode fazer isso de forma avulsa, pagando o valor da vida adicional, válido enquanto ele mantiver vínculo ativo com a empresa contratante.',
  },
  {
    question: 'E se meu colaborador não usar?',
    answer:
      'Enviamos comunicações e trilhas de ativação para te ajudar a engajar o time desde o primeiro dia.',
  },
  {
    question: 'Minha empresa tem mais de 50 colaboradores. E agora?',
    answer:
      'Para equipes com 51 ou mais colaboradores, montamos uma proposta sob medida. Fale com um especialista.',
  },
  {
    question: 'O que é a Starbem?',
    answer:
      'A Starbem é um benefício de saúde preventiva e bem-estar: consultas online com médico, psicólogo e nutricionista de +16 especialidades, prescrição digital, Stella IA 24h e exames com desconto em nossa rede parceira. Pode ser oferecido como benefício principal ou como complemento ao plano de saúde da empresa.',
  },
];

// desktop: aparece também na barra do topo (no menu mobile aparecem todos).
export const navLinks = [
  { href: '#planos', label: 'Escolha o plano', desktop: true },
  { href: '#planos', label: 'Calcule o valor', desktop: false },
  { href: '#como-funciona', label: 'Como funciona', desktop: false },
  { href: '#comparar', label: 'Compare os planos', desktop: true },
  { href: '#faq', label: 'Perguntas frequentes', desktop: true },
];

// TODO(comercial): definir destino real do CTA "Fale com um especialista".
export const SPECIALIST_URL = '#contato';
// TODO(produto): o checkout está fora deste escopo. Enquanto não existir, "Contratar"
// dos planos e do comparativo levam ao mesmo destino provisório do especialista.
export const CHECKOUT_URL = SPECIALIST_URL;
// TODO: trocar pelo link do WhatsApp comercial (https://wa.me/55DDDNUMERO). Enquanto isso, mesmo destino do CTA.
export const WHATSAPP_URL = SPECIALIST_URL;

// Rodapé (mesmo conteúdo de compreagora-a.starbem.app)
export const footerContent = {
  tagline:
    'Transformando a saúde mental corporativa através de tecnologia inovadora. Uma ponte entre seu agora e um amanhã melhor para seus colaboradores.',
  legal: [
    { label: 'Termos e Condições', href: 'https://starbem.app/termos-de-uso' },
    { label: 'Aviso de Privacidade', href: 'https://starbem.app/aviso-de-privacidade' },
  ],
  responsaveis: [
    {
      name: 'Dr. Leandro Rubio Faria',
      role: 'Médico responsável técnico de medicina e CEO da Starbem',
      reg: 'CRM 143103 SP',
    },
    { name: 'Dra. Ticiana Paiva', role: 'Head de saúde mental', reg: 'CRP 06/97950' },
    { name: 'Carolina Codicasa', role: 'Head de nutrição', reg: 'CRN 346679 SP' },
  ],
  channels: [
    { icon: 'help', label: 'Ajuda', href: 'https://intercom.help/starbem/pt-BR' },
    { icon: 'article', label: 'Blog', href: 'https://blog.starbem.app/' },
    { icon: 'campaign', label: 'Imprensa', href: 'https://viracomunicacao.com.br/' },
  ],
  reclameAquiUrl: 'https://www.reclameaqui.com.br/empresa/starbem/',
  social: {
    linkedin: 'https://www.linkedin.com/company/starbemsaude/',
    instagram: 'https://www.instagram.com/starbem.app',
    appStore: 'https://apps.apple.com/br/app/starbem/id1537879527',
    googlePlay: 'https://play.google.com/store/apps/details?id=com.br.starbem.app',
  },
} as const;
