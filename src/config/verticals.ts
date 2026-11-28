export type Module = 'clientes' | 'agenda' | 'vendas' | 'mensagens' | 'financeiro' | 'ia';
export type RegionVariant = 'dental' | 'body' | 'animal' | 'vehicle' | 'none';
export type ClientTabKey = 'sobre' | 'orcamentos' | 'servicos' | 'questionario' | 'imagens' | 'documentos' | 'debitos';
export type Labels = { cliente: string; clientes: string; agendamento: string; agendamentos: string; agenda: string; profissional: string; profissionais: string; atendimento: string; atendimentos: string; venda: string };
const all: Module[] = ['clientes', 'agenda', 'vendas', 'mensagens', 'financeiro', 'ia'];
const fullTabs: ClientTabKey[] = ['sobre', 'orcamentos', 'servicos', 'questionario', 'imagens', 'documentos', 'debitos'];
const orderTabs: ClientTabKey[] = ['sobre', 'orcamentos', 'debitos'];
const shopTabs: ClientTabKey[] = ['sobre', 'orcamentos', 'documentos', 'debitos'];
const baseTabLabels: Record<ClientTabKey, string> = { sobre: 'Sobre', orcamentos: 'Orçamentos', servicos: 'Serviços', questionario: 'Questionário', imagens: 'Imagens', documentos: 'Documentos', debitos: 'Débitos' };
type VerticalOpts = { modules?: Module[]; regionMap?: RegionVariant; clientTabs?: ClientTabKey[]; tabLabels?: Partial<Record<ClientTabKey, string>>; venda?: string; timed?: boolean; agenda?: string };
function vertical(name: string, client: string, clients: string, booking: string, bookings: string, professional = 'Profissional', professionals = 'Profissionais', opts: VerticalOpts = {}) {
  return {
    name,
    modules: opts.modules ?? all,
    regionMap: opts.regionMap ?? 'none',
    clientTabs: opts.clientTabs ?? fullTabs,
    tabLabels: { ...baseTabLabels, ...opts.tabLabels },
    labels: { cliente: client, clientes: clients, agendamento: booking, agendamentos: bookings, agenda: opts.agenda ?? 'Agenda', profissional: professional, profissionais: professionals, atendimento: booking, atendimentos: bookings, venda: opts.venda ?? 'Venda' },
    timed: opts.timed ?? true,
  };
}
export const verticals = {
  odontologia: vertical('Odontologia', 'Paciente', 'Pacientes', 'Consulta', 'Consultas', 'Dentista', 'Dentistas', { regionMap: 'dental', tabLabels: { servicos: 'Tratamentos', questionario: 'Anamnese' } }),
  medicina: vertical('Medicina', 'Paciente', 'Pacientes', 'Consulta', 'Consultas', 'Médico', 'Médicos', { regionMap: 'body', tabLabels: { servicos: 'Atendimentos', questionario: 'Anamnese' } }),
  veterinaria: vertical('Veterinária', 'Tutor', 'Tutores', 'Consulta', 'Consultas', 'Veterinário', 'Veterinários', { regionMap: 'animal', tabLabels: { servicos: 'Procedimentos', questionario: 'Anamnese' } }),
  fisioterapia: vertical('Fisioterapia', 'Paciente', 'Pacientes', 'Sessão', 'Sessões', 'Fisioterapeuta', 'Fisioterapeutas', { regionMap: 'body', tabLabels: { servicos: 'Sessões', questionario: 'Avaliação' } }),
  psicologia: vertical('Psicologia', 'Paciente', 'Pacientes', 'Sessão', 'Sessões', 'Psicólogo', 'Psicólogos', { modules: ['clientes', 'agenda', 'mensagens', 'financeiro', 'ia'], regionMap: 'body', tabLabels: { servicos: 'Sessões', questionario: 'Anamnese' } }),
  estetica: vertical('Estética e Beleza', 'Cliente', 'Clientes', 'Procedimento', 'Procedimentos', 'Profissional', 'Profissionais', { regionMap: 'body', tabLabels: { servicos: 'Procedimentos', questionario: 'Ficha de avaliação' } }),
  restaurante: vertical('Restaurante', 'Cliente', 'Clientes', 'Reserva', 'Reservas', 'Recurso', 'Recursos', { regionMap: 'none', clientTabs: orderTabs, tabLabels: { orcamentos: 'Pedidos' }, venda: 'Pedido' }),
  padaria: vertical('Padaria', 'Cliente', 'Clientes', 'Encomenda', 'Encomendas', 'Responsável', 'Responsáveis', { regionMap: 'none', timed: false, agenda: 'Encomendas', clientTabs: orderTabs, tabLabels: { orcamentos: 'Pedidos' }, venda: 'Encomenda' }),
  loja: vertical('Loja', 'Cliente', 'Clientes', 'Visita', 'Visitas', 'Vendedor', 'Vendedores', { modules: ['clientes', 'vendas', 'mensagens', 'financeiro', 'ia'], regionMap: 'none', clientTabs: shopTabs, tabLabels: { orcamentos: 'Pedidos' }, venda: 'Venda' }),
  servicos: vertical('Serviços Técnicos', 'Cliente', 'Clientes', 'Visita', 'Visitas', 'Técnico', 'Técnicos', { regionMap: 'vehicle', tabLabels: { questionario: 'Checklist' } }),
};
export type VerticalKey = keyof typeof verticals;
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
