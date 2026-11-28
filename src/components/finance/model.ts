import type { Cash, Entry, Movement } from '@/mocks/financeiro';
export const cents = (value: number) => Math.round(value * 100);
export const addMoney = (values: number[]) => values.reduce((sum, value) => sum + cents(value), 0) / 100;
export const difference = (counted: number, system: number) => (cents(counted) - cents(system)) / 100;
export function totals(entries: Entry[], paid = false) {
 const receitas = addMoney(entries.filter(entry => entry.type === 'Receita').map(entry => paid ? entry.paid : entry.expected));
 const despesas = addMoney(entries.filter(entry => entry.type === 'Despesa').map(entry => paid ? entry.paid : entry.expected));
 return { receitas, despesas, saldo: difference(receitas, despesas) };
}
export const cashBalance = (cash: Cash) => addMoney([cash.initial, ...cash.movements.map(m => m.type === 'Retirada' ? -m.value : m.value)]);
export const differenceTone = (value: number) => value === 0 ? 'success' : value < 0 ? 'danger' : 'warning';
export const commissionValue = (base: number, rate: number) => Math.round(cents(base) * rate) / 100;
export function appendMovement(cash: Cash, movement: Movement): Cash {
 return cash.closed ? cash : { ...cash, movements: [...cash.movements, movement] };
}
export const displayDate = (value: string) => value.slice(0, 10).split('-').reverse().join('/');
export const displayTime = (value: string) => `${displayDate(value)} ${value.slice(11, 16)}`;