import type { ProductLandingData } from '@/lib/products/types'

/**
 * Landing de venda do Gestão Fretamento Pro.
 *
 * Produto real: SaaS multi-tenant de gestão de frota e fretamento (veículos,
 * motoristas, rotas, viagens com state machine, ocorrências, combustível com
 * detecção de anomalia, manutenção, documentos, clientes/contratos e dashboards
 * executivo/operacional/frota/combustível).
 *
 * Diferenciais de venda destacados: detecção de anomalia de combustível
 * (km/l abaixo de 80% da média histórica) e os dashboards de decisão.
 *
 * REGRA: nada de métrica/cliente/depoimento fabricado. Funcionalidades reais.
 * Produto em desenvolvimento (parado desde 09/2026): lista de espera, preços a definir.
 */
export const fretamentoProLanding: ProductLandingData = {
  slug: 'fretamento-pro',
  name: 'Gestão Fretamento Pro',
  inDevelopment: true,
  accent: '#2563EB',

  /* ── SEO ── */
  metaTitle: 'Gestão Fretamento Pro — Gestão de frota',
  metaDescription:
    'Plataforma de gestão de frota e fretamento, em desenvolvimento: viagens, motoristas, combustível com detecção de anomalia, manutenção e dashboards executivos. Lista de espera aberta.',
  seoCategory: 'BusinessApplication',
  seoFeatureList: [
    'Gestão de viagens com ciclo completo (planejada → confirmada → em andamento → concluída)',
    'Cadastro de veículos, motoristas, rotas e clientes',
    'Controle de combustível com detecção automática de anomalia de consumo',
    'Gestão de manutenção preventiva e corretiva',
    'Registro de ocorrências operacionais',
    'Dashboards executivo, operacional, de frota e de combustível',
    'Operação multi-tenant com isolamento total de dados',
  ],

  /* ── Hero ── */
  badge: 'Em desenvolvimento · lista de espera aberta',
  heroTitle: 'A operação inteira da sua frota em uma plataforma só.',
  heroSubtitle:
    'Do planejamento da viagem ao abastecimento, o Gestão Fretamento Pro centraliza veículos, motoristas, rotas e custos — e avisa você quando o consumo de combustível sai da curva, antes do prejuízo virar rotina.',
  heroHighlights: [
    'Detecção automática de anomalia de combustível',
    'Dashboards de decisão com dado atualizado',
    'Ciclo de viagem ponta a ponta',
    'Multi-tenant e seguro',
  ],
  primaryCta: 'Entrar na lista de espera',
  secondaryCta: 'Ver planos',

  /* ── Problema ── */
  painsTitle: 'Gerir frota no Excel custa mais do que você imagina.',
  painsSubtitle:
    'Quando o controle está espalhado em planilhas, grupos de WhatsApp e papel, o prejuízo aparece tarde — e sem ninguém para responsabilizar.',
  pains: [
    {
      title: 'Combustível drenando a margem sem você ver',
      description:
        'Desvios de consumo, abastecimentos fora do padrão e km/l despencando passam despercebidos por semanas. Quando alguém nota, o rombo no caixa já aconteceu.',
    },
    {
      title: 'Viagem sem rastro do que aconteceu',
      description:
        'Quem confirmou? Saiu no horário? Atrasou? Sem um fluxo claro de status, cada viagem vira uma reconstrução de memória — e cliente cobrando do outro lado.',
    },
    {
      title: 'Manutenção e documentos vencendo no susto',
      description:
        'CNH, licenciamento, revisão preventiva: tudo controlado de cabeça até o dia em que um veículo é parado em blitz ou quebra em rota e a viagem inteira cai.',
    },
    {
      title: 'Decisão tomada olhando para o retrovisor',
      description:
        'Os números só fecham no fim do mês, no formato do contador. Sem dashboard de operação, você decide sobre frota com dados que já estão velhos.',
    },
  ],

  /* ── Funcionalidades ── */
  featuresTitle: 'Tudo o que a operação precisa, em um lugar.',
  featuresSubtitle:
    'Cada módulo foi construído para eliminar uma planilha e uma dor real de quem gere fretamento de verdade.',
  features: [
    {
      title: 'Combustível com detecção de anomalia',
      description:
        'A plataforma acompanha o km/l de cada veículo e compara com a média histórica. Quando o consumo cai abaixo de 80% do padrão, você é avisado na hora — fraude, vazamento ou problema mecânico flagrado antes de virar prejuízo.',
      highlight: 'Diferencial',
    },
    {
      title: 'Dashboards executivo e operacional',
      description:
        'Visões de decisão para a diretoria e visões de chão de operação para quem toca o dia a dia. Frota, viagens, custos e combustível em painéis vivos, não em relatórios atrasados.',
      highlight: 'Dado atualizado',
    },
    {
      title: 'Viagens com ciclo de vida completo',
      description:
        'Cada viagem passa por um fluxo claro — planejada, confirmada, em andamento e concluída — com validação de veículo e motorista na confirmação. Nada sai sem estar tudo certo, e nada se perde no caminho.',
    },
    {
      title: 'Frota, motoristas, rotas e clientes',
      description:
        'Cadastro central de veículos, condutores, rotas e clientes/contratos. A base única que alimenta toda a operação, sem retrabalho e sem informação duplicada.',
    },
    {
      title: 'Manutenção sob controle',
      description:
        'Registre manutenção preventiva e corretiva por veículo, acompanhe histórico e antecipe paradas. Frota disponível é frota faturando.',
    },
    {
      title: 'Documentos e vencimentos',
      description:
        'Centralize documentos de veículos e motoristas e mantenha vencimentos no radar. Módulo previsto para depois do lançamento.',
    },
    {
      title: 'Registro de ocorrências',
      description:
        'Atrasos, incidentes e imprevistos documentados na viagem certa. Histórico organizado para resolver com o cliente e melhorar a operação.',
    },
    {
      title: 'Multi-tenant e seguro por padrão',
      description:
        'Cada empresa opera em ambiente isolado, com dados separados de ponta a ponta. Pensado para escalar de uma frota a uma operação com várias filiais.',
      highlight: 'Multi-tenant',
    },
  ],

  /* ── Como funciona ── */
  stepsTitle: 'Do cadastro à operação em quatro passos.',
  steps: [
    {
      step: '01',
      title: 'Cadastre sua frota',
      description: 'Veículos, motoristas, rotas e clientes em uma base única. A fundação da operação fica pronta rápido.',
    },
    {
      step: '02',
      title: 'Planeje as viagens',
      description: 'Monte viagens, confirme com validação de veículo e motorista e coloque a operação em movimento.',
    },
    {
      step: '03',
      title: 'Registre combustível e ocorrências',
      description: 'Lance abastecimentos e imprevistos. O sistema vigia o consumo e sinaliza qualquer desvio fora da curva.',
    },
    {
      step: '04',
      title: 'Decida com os dashboards',
      description: 'Acompanhe frota, custos e combustível em painéis vivos e tome decisão com dado atual, não com achismo.',
    },
  ],

  /* ── Resultados ── */
  outcomesTitle: 'O que muda quando a frota roda no Fretamento Pro.',
  outcomes: [
    'Desvios de combustível flagrados na hora, não no fim do mês',
    'Visibilidade total do status de cada viagem',
    'Menos veículos parados por manutenção atrasada',
    'Custos de operação visíveis num painel só',
    'Fim das planilhas paralelas e do controle por WhatsApp',
    'Confirmação de viagem sem furo de veículo ou motorista',
    'Histórico organizado para resolver com o cliente',
    'Base pronta para escalar de uma frota a várias filiais',
  ],

  /* ── Planos ── */
  pricingTitle: 'Planos por porte da sua frota.',
  pricingSubtitle:
    'Os planos vão acompanhar o tamanho da sua operação, para crescer sem trocar de sistema. Todos os planos incluem a detecção de anomalia de combustível.',
  plans: [
    {
      name: 'Frota Pequena',
      price: 'A definir',
      description: 'Para operações enxutas que querem sair do Excel e profissionalizar o controle.',
      features: [
        'Até 10 veículos ativos',
        'Gestão de viagens, motoristas e rotas',
        'Controle de combustível com detecção de anomalia',
        'Controle de manutenção',
        'Dashboard operacional',
        'Suporte por e-mail',
      ],
      ctaLabel: 'Entrar na lista de espera',
    },
    {
      name: 'Operação',
      price: 'A definir',
      description: 'Para empresas de fretamento que precisam de visão executiva e operação no controle.',
      features: [
        'Até 50 veículos ativos',
        'Tudo do Frota Pequena',
        'Dashboards executivo, operacional, de frota e de combustível',
        'Registro completo de ocorrências',
        'Gestão de clientes e contratos',
        'Suporte prioritário',
      ],
      highlighted: true,
      ctaLabel: 'Entrar na lista de espera',
    },
    {
      name: 'Enterprise',
      price: 'A definir',
      description: 'Para grandes frotas e operações multi-filial que precisam de escala e flexibilidade.',
      features: [
        'Veículos ilimitados',
        'Tudo do plano Operação',
        'Operação com várias filiais ou empresas',
        'Onboarding e implantação assistidos',
        'Integrações sob medida',
        'Gerente de conta dedicado',
      ],
      ctaLabel: 'Entrar na lista de espera',
    },
  ],
  pricingNote:
    'O Gestão Fretamento Pro está em desenvolvimento e ainda não está à venda. Os valores e os limites de cada plano serão definidos no lançamento; entre na lista de espera para ser avisado.',

  /* ── FAQ ── */
  faq: [
    {
      q: 'Como funciona a detecção de anomalia de combustível?',
      a: 'A plataforma calcula o km/l de cada veículo a partir dos abastecimentos e do odômetro e compara com a média histórica recente. Quando o consumo cai abaixo de 80% do padrão daquele veículo, um alerta é gerado — assim você investiga possíveis fraudes, vazamentos ou problemas mecânicos antes que virem prejuízo recorrente.',
    },
    {
      q: 'Serve para a minha empresa de fretamento?',
      a: 'Sim. O Gestão Fretamento Pro foi feito para empresas de transporte e fretamento que precisam controlar frota, motoristas, viagens e custos em um só lugar. Funciona desde frotas pequenas até operações com várias filiais.',
    },
    {
      q: 'Preciso instalar alguma coisa?',
      a: 'Não. É uma plataforma web — você acessa pelo navegador, de qualquer dispositivo. Sem instalação, sem servidor para manter.',
    },
    {
      q: 'Meus dados ficam separados dos de outras empresas?',
      a: 'Sim. A plataforma é multi-tenant com isolamento total de dados: cada empresa opera em seu próprio ambiente, e as informações de uma operação nunca se misturam com as de outra.',
    },
    {
      q: 'O que é o ciclo de vida da viagem?',
      a: 'Cada viagem percorre um fluxo controlado — de planejada a confirmada, depois em andamento e concluída. Na confirmação, o sistema valida se veículo e motorista estão aptos, evitando que algo saia errado. Você sempre sabe em que estágio cada viagem está.',
    },
    {
      q: 'Quanto custa?',
      a: 'Os valores ainda não foram definidos: o produto está em desenvolvimento. Eles saem no lançamento, de acordo com o porte da frota.',
    },
    {
      q: 'Como começo a usar?',
      a: 'O Gestão Fretamento Pro está em desenvolvimento. Clique em "Entrar na lista de espera" e conte o porte da sua operação: avisamos você quando abrir e ajudamos no cadastro inicial da frota.',
    },
  ],

  /* ── CTA final ── */
  finalCtaTitle: 'Tire a sua frota do escuro.',
  finalCtaSubtitle:
    'Centralize a operação, flagre desvios de combustível na hora e decida com dado atualizado. Entre na lista de espera do Gestão Fretamento Pro.',
}
