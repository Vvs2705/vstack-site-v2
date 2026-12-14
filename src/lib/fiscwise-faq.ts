// ─── Types ───────────────────────────────────────────────────────────────────

export interface FiscWiseFAQItem {
  id: string
  question: string
  /**
   * Plain text answer. Paragraphs are separated by "\n\n" so consumers can
   * split on double-newline for multi-paragraph rendering.
   * A primeira frase responde a pergunta de forma direta (AEO/GEO: trecho
   * citável por IA), depois elabora.
   */
  answer: string
}

export interface CompetitorDifferential {
  title: string
  description: string
  /** Lucide icon component name (string). Consumer imports the component. */
  icon?: string
}

// ─── FAQ data (AEO/GEO — perguntas reais que contadores fazem a IA/Google) ──────
// Fiel ao produto real: central fiscal para escritórios de contabilidade.
// NÃO menciona Open Banking/conciliação bancária (não existe no produto).

export const FISCWISE_FAQ: FiscWiseFAQItem[] = [
  {
    id: 'faq-o-que-e',
    question: 'O que é o FiscWise?',
    answer:
      'O FiscWise é um sistema de gestão para escritórios de contabilidade que unifica, em uma só plataforma, o controle de clientes, certificados digitais, calendário de obrigações fiscais, guias (DAS, DARF, GPS, ISS), honorários, fechamento mensal e portal do cliente — com inteligência artificial aplicada à rotina fiscal.\n\nNa prática, ele junta num só lugar a carteira, os prazos, as guias e os honorários que o contador costuma espalhar em planilhas, reduzindo retrabalho e o risco de perder um prazo.',
  },
  {
    id: 'faq-para-quem',
    question: 'Para quem é o FiscWise?',
    answer:
      'Para contadores autônomos, escritórios de contabilidade e operações de BPO fiscal/contábil que precisam gerenciar muitos clientes (CNPJs) ao mesmo tempo.\n\nO sistema é multiempresa por natureza: cada cliente da sua carteira tem seu próprio perfil de regime tributário, obrigações, certificados e documentos, com isolamento total entre escritórios.',
  },
  {
    id: 'faq-certificados',
    question: 'Como o FiscWise controla certificados digitais que estão vencendo?',
    answer:
      'O FiscWise guarda os certificados A1 num cofre criptografado e cadastra os A3 (que ficam em token ou cartão), com monitoramento automático de validade: o painel destaca os que vencem nos próximos 30 dias, e cada uso do certificado A1 fica registrado.\n\nEm uma carteira de algumas centenas de clientes, vence aproximadamente um certificado por dia — e um A1 expirado trava a emissão de notas. O destaque no painel tira esse controle da planilha paralela.',
  },
  {
    id: 'faq-nfse-municipios',
    question: 'O FiscWise emite NFS-e em vários municípios?',
    answer:
      'Ainda não. Hoje o FiscWise organiza o cadastro e a gestão das notas de cada cliente. A emissão direta, com cancelamento e PDF/XML, depende de homologação com as prefeituras e com a NFS-e Nacional, e está em andamento.\n\nO FiscWise não apresenta nenhuma nota simulada como oficial: quando a emissão estiver liberada para o seu município, ela aparece no sistema.',
  },
  {
    id: 'faq-obrigacoes',
    question: 'Como funciona o calendário de obrigações fiscais?',
    answer:
      'O FiscWise tem um motor de obrigações que calendariza automaticamente as entregas de cada cliente conforme o regime tributário (Simples Nacional, Lucro Presumido, Lucro Real, MEI), o CNAE, o estado e o município.\n\nVocê recebe alertas de prazo, acompanha um checklist de documentos por obrigação e tem visão consolidada do que está pendente em toda a carteira — em vez de uma planilha manual de vencimentos.',
  },
  {
    id: 'faq-guias',
    question: 'O FiscWise automatiza o controle de DAS, DARF, GPS e ISS?',
    answer:
      'Sim. O sistema registra e acompanha as guias de impostos (DAS, DARF, GPS, ISS) de cada cliente, com status de pagamento (pendente/pago) e histórico.\n\nAssim você sabe, em tempo real, quais guias ainda não foram quitadas em toda a carteira, sem precisar conferir cliente por cliente.',
  },
  {
    id: 'faq-honorarios',
    question: 'Dá para cobrar os honorários dos clientes automaticamente?',
    answer:
      'Em parte. O FiscWise já controla os honorários e a inadimplência de cada cliente da carteira, sem planilha paralela.\n\nA régua de cobrança automática pelo WhatsApp depende da API oficial do WhatsApp Business e está em preparação.',
  },
  {
    id: 'faq-portal-cliente',
    question: 'Existe um portal do cliente para o escritório de contabilidade?',
    answer:
      'Sim. Cada cliente do seu escritório recebe acesso a um portal próprio, por convite (magic link), onde pode enviar e baixar documentos e acompanhar suas guias — tudo self-service.\n\nIsso reduz o vai-e-volta de e-mails e WhatsApp e diminui o backlog do escritório, porque o cliente resolve sozinho o que antes virava tarefa para a sua equipe.',
  },
  {
    id: 'faq-ia',
    question: 'Como a inteligência artificial ajuda na rotina contábil?',
    answer:
      'A IA do FiscWise lê e classifica documentos fiscais, resume os riscos e as pendências de cada cliente, simula o regime tributário mais vantajoso e responde dúvidas no chat. Os resultados são estimativas e devem ser validados pelo contador.\n\nAntes de enviar texto ao modelo de IA, o FiscWise troca CPF e CNPJ nos formatos usuais por marcadores, no chat, na leitura de documentos e nos resumos. Assim o número verdadeiro não sai do FiscWise para a IA, em linha com a LGPD.',
  },
  {
    id: 'faq-regimes',
    question: 'O FiscWise funciona com todos os regimes tributários?',
    answer:
      'Sim. O FiscWise é compatível com Simples Nacional, Lucro Presumido, Lucro Real e MEI. As obrigações, os alertas e os cálculos se adaptam automaticamente ao regime configurado para cada cliente.\n\nPara escritórios com carteira diversa — MEIs e empresas no Lucro Real na mesma base — a visão consolidada continua unificada, sem telas separadas.',
  },
  {
    id: 'faq-precos',
    question: 'Quanto custa o FiscWise? Como são os planos?',
    answer:
      'São três planos: Intermediário, R$ 149 por mês, com até 80 clientes e 5 usuários; Premium, R$ 349 por mês, sem limite de clientes e usuários e com relatório em PDF das simulações; e Enterprise, sob consulta, com contrato personalizado e ajuda para importar a carteira por planilha. Nenhum cobra por nota emitida nem por guia processada. Todos têm o fechamento mensal com dossiê em PDF.\n\nIntermediário e Premium começam com 14 dias grátis, sem cartão de crédito, para testar com a própria carteira.',
  },
  {
    id: 'faq-seguranca',
    question: 'O FiscWise é seguro e está em conformidade com a LGPD?',
    answer:
      'Sim. A plataforma é multi-tenant com isolamento rígido por escritório (Row-Level Security no banco), criptografia em trânsito e em repouso, e princípio de menor privilégio — cada usuário enxerga apenas os clientes e módulos que seu perfil autoriza.\n\nEm linha com a LGPD, CPF e CNPJ nos formatos usuais são mascarados antes de ir para a IA (chat, leitura de documentos e resumos), há exclusão permanente de dados mediante solicitação e auditoria de acessos por usuário.',
  },
  {
    id: 'faq-migracao',
    question: 'Já uso outro sistema. A migração para o FiscWise é complicada?',
    answer:
      'Não. Os clientes entram por planilha. O calendário de obrigações é montado pelo sistema a partir do regime, do CNAE e do município de cada cliente, e os certificados A1 você sobe no cofre.\n\nNo plano Enterprise, a V-STACK ajuda a preparar a planilha.',
  },
]

// ─── Diferenciais competitivos (fiéis ao produto real) ─────────────────────────
// Ângulo: carteira, prazos, guias e honorários num só lugar + cofre nativo + fechamento mensal
// + IA fiscal + sem taxa por nota. SEM Open Finance (não existe no produto).

export const COMPETITOR_COMPARISON: CompetitorDifferential[] = [
  {
    title: 'Carteira, prazos, guias e honorários num só lugar',
    description:
      'Clientes, calendário de obrigações, guias, honorários, cofre de certificados e portal do cliente num painel só. Em vez de planilhas paralelas, você opera a carteira inteira em um lugar.',
    icon: 'Layers',
  },
  {
    title: 'Cofre de certificados nativo',
    description:
      'Certificados A1 no cofre e A3 no cadastro; o painel destaca os que vencem nos próximos 30 dias e cada uso do A1 fica registrado, embutido na operação, não num produto avulso contratado à parte.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Fechamento mensal com dossiê',
    description:
      'Fechamento por competência de cada cliente, com dossiê em PDF gerado pelo sistema, pronto para arquivar ou enviar.',
    icon: 'FileText',
  },
  {
    title: 'IA que resume riscos e pendências',
    description:
      'A inteligência artificial lê e classifica documentos, resume riscos e pendências de cada cliente e simula o regime, com CPF e CNPJ trocados por marcadores no chat, nos documentos e nos resumos (LGPD).',
    icon: 'Sparkles',
  },
  {
    title: 'Sem taxa por nota',
    description:
      'Mensalidade por plano, independente de quantas notas ou guias você processa — o contrário do preço por transação de muitos concorrentes.',
    icon: 'CircleDollarSign',
  },
  {
    title: 'Construído para contadores',
    description:
      'Não é um ERP genérico adaptado. Cada fluxo, alerta e relatório foi desenhado para a operação de um escritório de contabilidade — multiempresa, multirregime, com o portal do cliente que reduz o seu backlog.',
    icon: 'Users',
  },
]
