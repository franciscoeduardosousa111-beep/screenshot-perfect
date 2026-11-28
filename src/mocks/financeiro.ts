import { professionals } from './data';
export type Entry = { id: number; due: string; description: string; category: string; type: 'Receita' | 'Despesa'; expected: number; paid: number; status: 'pago' | 'pendente' | 'atrasado'; account: string; method: string; note: string };
export type Movement = { id: number; type: 'Dinheiro' | 'Cheque' | 'Aporte' | 'Retirada'; value: number; reason: string; date: string };
export type Cash = { id: number; account: string; opened: string; openedBy: string; initial: number; closed: boolean; movements: Movement[]; counted?: number; closedAt?: string };
export const accounts = ['Caixa da recepção', 'Conta principal', 'Caixa da unidade Centro'];
export const methods = ['Pix', 'Dinheiro', 'Cartão de crédito', 'Cartão de débito', 'Transferência', 'Cheque'];
export const categories = ['Serviços', 'Materiais', 'Estrutura', 'Equipe', 'Marketing', 'Outros'];
export const initialEntries: Entry[] = [
 { id: 1, due: '2026-11-03', description: 'Mariana Oliveira · Avaliação completa', category: 'Serviços', type: 'Receita', expected: 180, paid: 180, status: 'pago', account: 'Conta principal', method: 'Pix', note: '' },
 { id: 2, due: '2026-11-05', description: 'Aluguel da unidade', category: 'Estrutura', type: 'Despesa', expected: 2400, paid: 2400, status: 'pago', account: 'Conta principal', method: 'Transferência', note: '' },
 { id: 3, due: '2026-11-07', description: 'Lucas Ferreira · Pacote completo', category: 'Serviços', type: 'Receita', expected: 980, paid: 980, status: 'pago', account: 'Conta principal', method: 'Cartão de crédito', note: '' },
 { id: 4, due: '2026-11-10', description: 'Materiais de atendimento', category: 'Materiais', type: 'Despesa', expected: 460, paid: 460, status: 'pago', account: 'Caixa da recepção', method: 'Dinheiro', note: '' },
 { id: 5, due: '2026-11-12', description: 'Ana Beatriz Santos · Plano de atendimento', category: 'Serviços', type: 'Receita', expected: 1560, paid: 1560, status: 'pago', account: 'Conta principal', method: 'Pix', note: '' },
 { id: 6, due: '2026-11-16', description: 'Energia e internet', category: 'Estrutura', type: 'Despesa', expected: 380, paid: 380, status: 'pago', account: 'Conta principal', method: 'Transferência', note: '' },
 { id: 7, due: '2026-11-18', description: 'Pedro Almeida · Reparo especializado', category: 'Serviços', type: 'Receita', expected: 320, paid: 0, status: 'atrasado', account: 'Conta principal', method: 'Pix', note: '' },
 { id: 8, due: '2026-11-20', description: 'Campanha de novembro', category: 'Marketing', type: 'Despesa', expected: 250, paid: 0, status: 'atrasado', account: 'Conta principal', method: 'Cartão de crédito', note: '' },
 { id: 9, due: '2026-11-23', description: 'Juliana Costa · Sessão de acompanhamento', category: 'Serviços', type: 'Receita', expected: 240, paid: 240, status: 'pago', account: 'Caixa da recepção', method: 'Dinheiro', note: '' },
 { id: 10, due: '2026-11-26', description: 'Rafael Martins · Procedimento preventivo', category: 'Serviços', type: 'Receita', expected: 290, paid: 290, status: 'pago', account: 'Caixa da unidade Centro', method: 'Cheque', note: '' },
 { id: 11, due: '2026-11-29', description: 'Mariana Oliveira · Pacote completo', category: 'Serviços', type: 'Receita', expected: 980, paid: 0, status: 'pendente', account: 'Conta principal', method: 'Pix', note: '' },
 { id: 12, due: '2026-11-30', description: 'Repasse da equipe', category: 'Equipe', type: 'Despesa', expected: 700, paid: 0, status: 'pendente', account: 'Conta principal', method: 'Transferência', note: '' },
];
export const initialCash: Cash[] = [
 { id: 1, account: 'Caixa da recepção', opened: '2026-11-28T08:00:00', openedBy: 'Francisco Sousa', initial: 300, closed: false, movements: [
  { id: 1, type: 'Dinheiro', value: 240, reason: 'Sessão de acompanhamento', date: '2026-11-28T09:10:00' },
  { id: 2, type: 'Cheque', value: 290, reason: 'Procedimento preventivo', date: '2026-11-28T10:30:00' },
  { id: 3, type: 'Aporte', value: 100, reason: 'Reserva para troco', date: '2026-11-28T11:00:00' },
  { id: 4, type: 'Retirada', value: 80, reason: 'Compra de materiais', date: '2026-11-28T12:00:00' },
 ] },
 { id: 2, account: 'Caixa da unidade Centro', opened: '2026-11-28T08:30:00', openedBy: 'Camila Rodrigues', initial: 200, closed: false, movements: [{ id: 5, type: 'Dinheiro', value: 180, reason: 'Avaliação completa', date: '2026-11-28T10:00:00' }] },
 { id: 3, account: 'Conta principal', opened: '2026-11-27T08:00:00', openedBy: 'Francisco Sousa', initial: 500, closed: true, counted: 500, closedAt: '2026-11-27T18:00:00', movements: [] },
];
export const commissions = professionals.slice(1).map((name, index) => ({ name, rate: 0.3, base: [1980, 1270, 640][index] ?? 0 }));