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
  { label: 'Exames', values: ['-', 'Melhores preços\n(via parceiro)', '-'] },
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
  { question: 'Posso cancelar quando quiser?' },
  {
    question: 'Dependentes estão incluídos?',
    answer:
      'Dependentes não estão incluídos automaticamente no plano. Se o colaborador quiser adicionar um dependente, pode fazer isso de forma avulsa, pagando o valor da vida adicional, válido enquanto ele mantiver vínculo ativo com a empresa contratante.',
  },
  {
    question: 'Como funciona o pagamento?',
    answer:
      'O pagamento é feito exclusivamente via cartão de crédito, com cobrança mensal recorrente durante os 6 meses de fidelidade. Ao final desse período, caso não haja cancelamento, a assinatura é renovada automaticamente.',
  },
  {
    question: 'E se meu colaborador não usar?',
    answer:
      'Nós enviamos comunicações e trilhas de ativação para engajar o time. Empresas Starbem têm em média 3x mais adesão que benefícios de saúde tradicionais.',
  },
];

export const FAQ_FALLBACK_ANSWER = 'Fale com um especialista para saber os detalhes.';

export const navLinks = [
  { href: '#planos', label: 'Escolha o plano' },
  { href: '#comparar', label: 'Compare os planos' },
  { href: '#faq', label: 'Perguntas frequentes' },
];

// TODO(comercial): definir destino real do CTA "Fale com especialista" e dos botões de compra.
export const SPECIALIST_URL = '#contato';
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
