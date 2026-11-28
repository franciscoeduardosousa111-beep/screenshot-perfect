import { describe, expect, it } from 'vitest';
import { initialCash, initialEntries, accounts } from '@/mocks/financeiro';
import { addMoney, appendMovement, cashBalance, commissionValue, difference, differenceTone, totals } from './model';
describe('Financeiro', () => {
 it('inicia com 12 lançamentos', () => expect(initialEntries).toHaveLength(12));
 it('possui 3 contas', () => expect(accounts).toHaveLength(3));
 it('inicia com 2 caixas em aberto', () => expect(initialCash.filter(cash => !cash.closed)).toHaveLength(2));
 it('inicia com 1 caixa fechado', () => expect(initialCash.filter(cash => cash.closed)).toHaveLength(1));
 it('atualiza receitas ao adicionar um recebimento', () => {
  const original = initialEntries[0]; if (!original) throw new Error('Lançamento ausente');
  const result = totals([...initialEntries, { ...original, id: 50, expected: 180, paid: 0 }]);
  expect(result.receitas).toBe(totals(initialEntries).receitas + 180);
 });
 it('atualiza despesas e saldo ao adicionar despesa', () => {
  const original = initialEntries[0]; if (!original) throw new Error('Lançamento ausente');
  const previous = totals(initialEntries); const result = totals([...initialEntries, { ...original, type: 'Despesa', expected: 35 }]);
  expect(result.despesas).toBe(previous.despesas + 35); expect(result.saldo).toBe(previous.saldo - 35);
 });
 it('aporte aumenta saldo', () => {
  const cash = initialCash[0]; if (!cash) throw new Error('Caixa ausente');
  const result = appendMovement(cash, { id: 10, type: 'Aporte', value: 100, reason: 'Troco', date: '2026-11-28' });
  expect(cashBalance(result)).toBe(cashBalance(cash) + 100);
 });
 it('retirada diminui saldo', () => {
  const cash = initialCash[0]; if (!cash) throw new Error('Caixa ausente');
  const result = appendMovement(cash, { id: 10, type: 'Retirada', value: 80, reason: 'Materiais', date: '2026-11-28' });
  expect(cashBalance(result)).toBe(cashBalance(cash) - 80);
 });
 it('diferença zero é success', () => expect(differenceTone(difference(850, 850))).toBe('success'));
 it('falta é danger', () => expect(differenceTone(difference(800, 850))).toBe('danger'));
 it('sobra é warning', () => expect(differenceTone(difference(900, 850))).toBe('warning'));
 it('transações consideram apenas valores pagos', () => expect(totals(initialEntries, true)).toEqual({ receitas: 3250, despesas: 3240, saldo: 10 }));
 it('comissão de 30% sobre serviços', () => expect(commissionValue(1980, 0.3)).toBe(594));
 it('evita quebra de caixa por arredondamento', () => expect(difference(addMoney([0.1, 0.2]), 0.3)).toBe(0));
});