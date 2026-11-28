import { describe, expect, it } from 'vitest';
import { initialQuotes, initialOpportunities } from '@/mocks/clientsData';
import { allowedDocuments, answeredCount, defaultStages, dentalRows, moveOpportunity, quoteTotal, stageItems } from './nexo-rules';

describe('stages 2B and 2C rules', () => {
  it('totals all quote items', () => { expect(quoteTotal(initialQuotes[0]?.items ?? [])).toBe(470); });
  it('empty quotes have zero total', () => { expect(quoteTotal([])).toBe(0); });
  it('counts only completed questionnaire answers', () => { expect(answeredCount(['texto','','Sim','Não','Não sei','  '])).toBe(4); });
  it('limits no-map documents to contract and consent', () => { expect(allowedDocuments('none')).toEqual(['Contrato','Termo de Consentimento']); });
  it('limits vehicle documents to contract and consent', () => { expect(allowedDocuments('vehicle')).toEqual(['Contrato','Termo de Consentimento']); });
  it('keeps four document types for dental', () => { expect(allowedDocuments('dental')).toEqual(['Contrato','Termo de Consentimento','Receituário','Atestado']); });
  it('uses permanent FDI ordering', () => { expect(dentalRows(false)[0]).toEqual([18,17,16,15,14,13,12,11,21,22,23,24,25,26,27,28]); expect(dentalRows(false)[1]).toEqual([48,47,46,45,44,43,42,41,31,32,33,34,35,36,37,38]); });
  it('uses deciduous FDI ordering', () => { expect(dentalRows(true)).toEqual([[55,54,53,52,51,61,62,63,64,65],[85,84,83,82,81,71,72,73,74,75]]); });
  it('uses distinct funnel terminal stages', () => { expect(defaultStages.venda).toEqual(['Em aberto','Em andamento','Ganha','Perdida']); expect(defaultStages.agendamento).toEqual(['Em aberto','Em andamento','Agendada','Perdida']); expect(defaultStages.personalizado).toEqual(['Em aberto','Em andamento','Concluída','Perdida']); });
  it('moves an opportunity within its funnel', () => { const result = moveOpportunity(initialOpportunities,1,'venda','Ganha',defaultStages.venda); expect(result.find(item => item.id === 1)?.stage).toBe('Ganha'); expect(stageItems(result,'venda','Ganha')).toHaveLength(2); });
  it('does not move across funnels', () => { expect(moveOpportunity(initialOpportunities,1,'agendamento','Agendada',defaultStages.agendamento)).toEqual(initialOpportunities); });
  it('rejects unknown target stages', () => { expect(moveOpportunity(initialOpportunities,1,'venda','Inexistente',defaultStages.venda)).toEqual(initialOpportunities); });
});