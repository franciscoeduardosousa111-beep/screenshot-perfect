import { describe, expect, it } from 'vitest';
import { initialClients, initialDebts } from '@/mocks/clientsData';
import { debtTotals, matchClient, validateClient } from './model';

describe('customer rules', () => {
  it('requires a name', () => { expect(validateClient(' ', '(11) 99812-4430').name).not.toBe(''); });
  it('requires a phone', () => { expect(validateClient('Mariana Oliveira', ' ').phone).not.toBe(''); });
  it('accepts both required fields', () => { expect(validateClient('Mariana Oliveira', '(11) 99812-4430')).toEqual({ name: '', phone: '' }); });
  it('searches name, document and phone', () => {
    const client = initialClients.find(item => item.id === 1);
    if (!client) throw new Error('Missing original record');
    for (const query of ['mariana', '348.920.114-20', '998124430']) expect(matchClient(client, query)).toBe(true);
    expect(matchClient(client, 'unmatched')).toBe(false);
  });
  it('separates received and pending totals', () => { expect(debtTotals(initialDebts)).toEqual({ received: 470, pending: 560 }); });
  it('moves the payment amount from pending to received', () => {
    const received = initialDebts.map(debt => debt.id === 3 ? { ...debt, received: true } : debt);
    expect(debtTotals(received)).toEqual({ received: 790, pending: 240 });
  });
});