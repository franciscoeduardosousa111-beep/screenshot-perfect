import type { FunnelKey, Opportunity, QuoteItem, ClientDocument } from '@/mocks/clientsData';
import type { RegionVariant } from '@/config/verticals';

export const defaultStages: Record<FunnelKey, string[]> = {
  venda: ['Em aberto', 'Em andamento', 'Ganha', 'Perdida'],
  agendamento: ['Em aberto', 'Em andamento', 'Agendada', 'Perdida'],
  personalizado: ['Em aberto', 'Em andamento', 'Concluída', 'Perdida'],
};
export const quoteTotal = (items: QuoteItem[]) => items.reduce((total, item) => total + item.value, 0);
export const answeredCount = (answers: string[]) => answers.filter(answer => answer.trim()).length;
export const allowedDocuments = (variant: RegionVariant): ClientDocument['type'][] => variant === 'none' || variant === 'vehicle' ? ['Contrato', 'Termo de Consentimento'] : ['Contrato', 'Termo de Consentimento', 'Receituário', 'Atestado'];
export const stageItems = (items: Opportunity[], funnel: FunnelKey, stage: string) => items.filter(item => item.funnel === funnel && item.stage === stage);
export function moveOpportunity(items: Opportunity[], id: number, funnel: FunnelKey, stage: string, stages: string[]) {
  if (!stages.includes(stage)) return items;
  return items.map(item => item.id === id && item.funnel === funnel ? { ...item, stage } : item);
}
export const dentalRows = (deciduous: boolean) => deciduous
  ? [[55,54,53,52,51,61,62,63,64,65], [85,84,83,82,81,71,72,73,74,75]]
  : [[18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28], [48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38]];