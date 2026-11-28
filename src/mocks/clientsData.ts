export type ClientRecord = {
  id: number; code: string; name: string; age: number; document: string; phone: string;
  email: string; source: string; priceTable: string; tags: string[]; nextAppointment: string;
  pets?: { name: string; species: string; breed: string; age: string; weight: string }[];
};
export type ChatMsg = { id: number; sender: 'Robô' | 'Humano' | 'Cliente'; text: string; time: string };
export type QuoteItem = { id: number; service: string; table: string; value: number; cost: number; professional: string; regions: string[] };
export type Quote = { id: number; description: string; responsible: string; date: string; status: 'em aberto' | 'aprovado' | 'reprovado'; items: QuoteItem[] };
export type ServiceRecord = { id: number; name: string; region: string; professional: string; date: string; status: 'aberto' | 'finalizado'; note: string };
export type QuestionnaireRecord = { id: number; template: string; date: string; filledBy: 'profissional' | 'cliente'; signed: boolean; answered: number; total: number };
export type ClientImage = { id: number; title: string; category: string; date: string; accent: string };
export type ClientDocument = { id: number; type: 'Contrato' | 'Termo de Consentimento' | 'Receituário' | 'Atestado'; title: string; date: string; status: string };
export type DebtRecord = { id: number; date: string; name: string; value: number; received: boolean };
export type LeadTemp = 'FRIO' | 'MORNO' | 'QUENTE' | 'PRONTO';
export type FunnelKey = 'venda' | 'agendamento' | 'personalizado';
export type Opportunity = { id: number; funnel: FunnelKey; stage: string; client: string; title: string; value: number; source: string; temp: LeadTemp; date: string };

export const leadSources = ['Instagram', 'Indicação', 'Google', 'WhatsApp', 'Retorno', 'Site'];
export const priceTables = ['Tabela Particular', 'Convênio Premium', 'Plano Fidelidade'];
export const catalogServices = [
  { name: 'Avaliação completa', value: 180, cost: 35 },
  { name: 'Restauração / Reparo especializado', value: 320, cost: 75 },
  { name: 'Sessão de acompanhamento', value: 240, cost: 40 },
  { name: 'Procedimento preventivo', value: 290, cost: 60 },
  { name: 'Pacote completo (4 etapas)', value: 980, cost: 210 },
];

export const initialClients: ClientRecord[] = [
  { id: 1, code: 'CL-1042', name: 'Mariana Oliveira', age: 34, document: '348.920.114-20', phone: '(11) 99812-4430', email: 'mariana.oliveira@email.com', source: 'Instagram', priceTable: 'Tabela Particular', tags: ['Recorrente', 'VIP'], nextAppointment: '23/11/2026 às 09:00', pets: [{ name: 'Thor', species: 'Cão', breed: 'Golden Retriever', age: '4 anos', weight: '31 kg' }, { name: 'Luna', species: 'Gato', breed: 'SRD', age: '2 anos', weight: '4,2 kg' }] },
  { id: 2, code: 'CL-1043', name: 'Lucas Ferreira', age: 29, document: '412.551.809-11', phone: '(11) 99740-1822', email: 'lucas.ferreira@email.com', source: 'Google', priceTable: 'Convênio Premium', tags: ['Novo'], nextAppointment: '24/11/2026 às 10:00', pets: [{ name: 'Bidu', species: 'Cão', breed: 'Beagle', age: '3 anos', weight: '12 kg' }] },
  { id: 3, code: 'CL-1044', name: 'Ana Beatriz Santos', age: 41, document: '287.104.332-08', phone: '(11) 98611-7094', email: 'ana.santos@email.com', source: 'Indicação', priceTable: 'Tabela Particular', tags: ['VIP', 'Fidelidade'], nextAppointment: '25/11/2026 às 09:00', pets: [{ name: 'Mel', species: 'Cão', breed: 'Poodle', age: '6 anos', weight: '7,5 kg' }] },
  { id: 4, code: 'CL-1045', name: 'Pedro Almeida', age: 37, document: '309.774.219-45', phone: '(11) 99402-6618', email: 'pedro.almeida@email.com', source: 'WhatsApp', priceTable: 'Plano Fidelidade', tags: ['Retorno'], nextAppointment: '26/11/2026 às 11:00' },
  { id: 5, code: 'CL-1046', name: 'Juliana Costa', age: 26, document: '455.218.990-62', phone: '(11) 98891-3305', email: 'juliana.costa@email.com', source: 'Instagram', priceTable: 'Tabela Particular', tags: ['Recorrente'], nextAppointment: '27/11/2026 às 09:00' },
  { id: 6, code: 'CL-1047', name: 'Rafael Martins', age: 45, document: '198.663.401-73', phone: '(11) 99123-8841', email: 'rafael.martins@email.com', source: 'Indicação', priceTable: 'Convênio Premium', tags: ['Empresarial'], nextAppointment: '28/11/2026 às 10:00' },
];

export const initialMessages: ChatMsg[] = [
  { id: 1, sender: 'Robô', text: 'Olá Mariana! Lembrete automático do seu horário confirmado para 23/11 às 09:00.', time: 'Ontem, 14:10' },
  { id: 2, sender: 'Cliente', text: 'Perfeito, estarei aí pontualmente. Posso levar os exames recentes?', time: 'Ontem, 14:18' },
  { id: 3, sender: 'Humano', text: 'Com certeza! Deixei registrado na sua ficha para a Dra. Helena avaliar.', time: 'Ontem, 14:25' },
  { id: 4, sender: 'Robô', text: 'Enviamos também o resumo do seu último orçamento por WhatsApp.', time: 'Hoje, 08:30' },
];

export const initialQuotes: Quote[] = [
  { id: 1, description: 'Plano completo de atendimento', responsible: 'Dra. Helena Costa', date: '2026-11-18', status: 'aprovado', items: [{ id: 1, service: 'Avaliação completa', table: 'Tabela Particular', value: 180, cost: 35, professional: 'Dra. Helena Costa', regions: ['15 (D)', '16 (O/I)'] }, { id: 2, service: 'Procedimento preventivo', table: 'Tabela Particular', value: 290, cost: 60, professional: 'Dra. Helena Costa', regions: ['Arcada superior'] }] },
  { id: 2, description: 'Etapa complementar de acompanhamento', responsible: 'Dr. Ricardo Mendes', date: '2026-11-22', status: 'em aberto', items: [{ id: 3, service: 'Restauração / Reparo especializado', table: 'Tabela Particular', value: 320, cost: 75, professional: 'Dr. Ricardo Mendes', regions: ['21 (V)'] }] },
  { id: 3, description: 'Proposta anterior revisada', responsible: 'Dra. Sofia Almeida', date: '2026-10-14', status: 'reprovado', items: [{ id: 4, service: 'Pacote completo (4 etapas)', table: 'Plano Fidelidade', value: 980, cost: 210, professional: 'Dra. Sofia Almeida', regions: ['Arcadas'] }] },
];

export const initialServices: ServiceRecord[] = [
  { id: 1, name: 'Avaliação inicial e diagnóstico', region: '15 (D)', professional: 'Dra. Helena Costa', date: '2026-11-10', status: 'finalizado', note: 'Sem intercorrências, retorno em 30 dias.' },
  { id: 2, name: 'Restauração / Reparo especializado', region: '21 (V)', professional: 'Dra. Helena Costa', date: '2026-11-23', status: 'aberto', note: 'Aguardando confirmação de material.' },
  { id: 3, name: 'Acompanhamento de rotina', region: 'Tórax', professional: 'Dr. Ricardo Mendes', date: '2026-11-26', status: 'aberto', note: 'Revisão programada.' },
];

export const initialQuestionnaires: QuestionnaireRecord[] = [
  { id: 1, template: 'Ficha inicial padrão', date: '2026-11-10', filledBy: 'profissional', signed: true, answered: 5, total: 5 },
  { id: 2, template: 'Acompanhamento de retorno', date: '2026-11-20', filledBy: 'cliente', signed: false, answered: 4, total: 5 },
];

export const initialImages: ClientImage[] = [
  { id: 1, title: 'Registro inicial - vista frontal', category: 'Avaliação', date: '2026-11-21', accent: 'var(--primary)' },
  { id: 2, title: 'Acompanhamento etapa 1', category: 'Evolução', date: '2026-11-14', accent: 'var(--info)' },
  { id: 3, title: 'Comparativo de detalhe', category: 'Exame', date: '2026-10-29', accent: 'var(--violet)' },
  { id: 4, title: 'Documentação fotográfica', category: 'Histórico', date: '2026-10-12', accent: 'var(--success)' },
];

export const initialDocuments: ClientDocument[] = [
  { id: 1, type: 'Contrato', title: 'Contrato de prestação de serviços #204', date: '2026-11-18', status: 'Assinado' },
  { id: 2, type: 'Termo de Consentimento', title: 'Termo de ciência e autorização', date: '2026-11-18', status: 'Assinado' },
  { id: 3, type: 'Receituário', title: 'Orientações e prescrição pós-atendimento', date: '2026-11-10', status: 'Emitido' },
  { id: 4, type: 'Atestado', title: 'Declaração de comparecimento', date: '2026-11-10', status: 'Emitido' },
];

export const initialDebts: DebtRecord[] = [
  { id: 1, date: '2026-11-10', name: 'Avaliação completa - Parcela 1/2', value: 180, received: true },
  { id: 2, date: '2026-11-18', name: 'Procedimento preventivo', value: 290, received: true },
  { id: 3, date: '2026-11-28', name: 'Restauração / Reparo especializado', value: 320, received: false },
  { id: 4, date: '2026-12-05', name: 'Sessão de acompanhamento', value: 240, received: false },
];

export const initialOpportunities: Opportunity[] = [
  { id: 1, funnel: 'venda', stage: 'Em aberto', client: 'Mariana Oliveira', title: 'Plano completo de atendimento', value: 1240, source: 'Instagram', temp: 'QUENTE', date: '2026-11-22' },
  { id: 2, funnel: 'venda', stage: 'Em aberto', client: 'Lucas Ferreira', title: 'Pacote trimestral', value: 680, source: 'Google', temp: 'MORNO', date: '2026-11-21' },
  { id: 3, funnel: 'venda', stage: 'Em andamento', client: 'Ana Beatriz Santos', title: 'Renovação fidelidade', value: 980, source: 'Indicação', temp: 'PRONTO', date: '2026-11-20' },
  { id: 4, funnel: 'venda', stage: 'Ganha', client: 'Rafael Martins', title: 'Atendimento empresarial', value: 1560, source: 'WhatsApp', temp: 'PRONTO', date: '2026-11-18' },
  { id: 5, funnel: 'venda', stage: 'Perdida', client: 'Pedro Almeida', title: 'Orçamento avulso', value: 320, source: 'Site', temp: 'FRIO', date: '2026-11-15' },
  { id: 6, funnel: 'agendamento', stage: 'Em aberto', client: 'Juliana Costa', title: 'Primeira avaliação', value: 180, source: 'Instagram', temp: 'QUENTE', date: '2026-11-23' },
  { id: 7, funnel: 'agendamento', stage: 'Em andamento', client: 'Lucas Ferreira', title: 'Retorno mensal', value: 240, source: 'WhatsApp', temp: 'MORNO', date: '2026-11-22' },
  { id: 8, funnel: 'agendamento', stage: 'Agendada', client: 'Mariana Oliveira', title: 'Horário confirmado', value: 290, source: 'Retorno', temp: 'PRONTO', date: '2026-11-23' },
  { id: 9, funnel: 'personalizado', stage: 'Em aberto', client: 'Ana Beatriz Santos', title: 'Campanha de reativação', value: 450, source: 'Indicação', temp: 'MORNO', date: '2026-11-21' },
  { id: 10, funnel: 'personalizado', stage: 'Concluída', client: 'Juliana Costa', title: 'Indicação convertida', value: 520, source: 'Indicação', temp: 'PRONTO', date: '2026-11-19' },
];