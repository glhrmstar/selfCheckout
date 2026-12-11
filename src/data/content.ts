// Conteúdo da home, a partir do handoff "Self Checkout · Handoff" (artefato claude.ai, home nova).
// Textos marcados com TODO precisam de validação de Produto/Comercial/Jurídico antes de publicar.

export type PlanId = 'care' | 'premium' | 'mind';

export type Plan = {
  id: PlanId;
  name: string;
  /** Valor por vida no mês, em centavos (evita erro de ponto flutuante na calculadora). */
  priceCents: number;
  features: string[];
  badge?: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: 'care',
    name: 'Starbem Care',
    priceCents: 5690,
    features: [
      '2 Sessões / mês com Psicologia',
      '1 Sessão / mês com Nutrição',
      '1 Consulta / mês com Clínico Geral',
    ],
  },
  {
    id: 'premium',
    name: 'Starbem Premium',
    priceCents: 7590,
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
    priceCents: 6640,
    features: ['8 Sessões / mês com Psicologia', '1 Sessão / mês com Nutrição'],
  },
];

export const PLAN_HIGHLIGHT = '24h de suporte emocional Stella';
export const PRICE_SUFFIX = '/ por vida no mês';

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const formatBRL = (cents: number) => brl.format(cents / 100);

// Calculadora
export const CALC_MIN_LIVES = 1;
export const CALC_MAX_LIVES = 50;
export const CALC_DEFAULT_LIVES = 30; // faixa 26-30
// TODO(produto/comercial): texto do handoff mantido literal, com [N], até a regra ser definida
// (quantas vidas são cobradas e até quantos colaboradores entram sem custo em cada faixa).
export const CALC_NOTE = ['Você paga por [N] vidas e pode incluir até [N]', 'colaboradores, sem custo adicional.'] as const;

// Selos girados da faixa visual (abaixo do hero).
export const visualTags = {
  online: 'Contratação 100% online',
  card: 'Pague com cartão de crédito',
  noWaiting: 'Sem carência',
  // Coerente com a FAQ ("Não há fidelidade", aviso prévio de 60 dias). TODO(jurídico): validar com o contrato.
  noLockIn: 'Sem fidelidade',
};

export const steps = [
  {
    title: 'Use a calculadora',
    description: 'Escolha o plano e o número de colaboradores e',
    link: { label: 'veja o valor na hora.', href: '#calculadora' },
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
      'O valor é por colaborador, por mês, e varia conforme o plano e o número de colaboradores. Use a calculadora para ver o valor exato para a sua empresa.',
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

export const navLinks = [
  { href: '#planos', label: 'Escolha o plano' },
  { href: '#calculadora', label: 'Calcule o valor' },
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#comparar', label: 'Compare os planos' },
  { href: '#faq', label: 'Perguntas frequentes' },
];

// TODO(comercial): definir destino real do CTA "Fale com um especialista".
export const SPECIALIST_URL = '#contato';
// TODO(produto): o checkout está fora deste escopo. Enquanto não existir, "Comprar"/"Contratar"
// dos planos e da calculadora levam ao mesmo destino provisório do especialista.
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
