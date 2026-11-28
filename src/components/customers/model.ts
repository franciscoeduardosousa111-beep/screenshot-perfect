import type { ClientRecord, DebtRecord } from '@/mocks/clientsData';

export const initials = (name: string) => name.split(' ').filter(Boolean).map(part => part[0]).slice(0, 2).join('');
export const displayDate = (date: string) => date.split('-').reverse().join('/');
export function validateClient(name: string, phone: string) {
  return { name: name.trim() ? '' : 'Informe o nome.', phone: phone.trim() ? '' : 'Informe o celular.' };
}
export function matchClient(client: ClientRecord, search: string) {
  const query = search.trim().toLocaleLowerCase('pt-BR');
  const digits = query.replace(/\D/g, '');
  return [client.name, client.document, client.phone].some(value => value.toLocaleLowerCase('pt-BR').includes(query))
    || Boolean(digits && /\d/.test(query) && [client.document, client.phone].some(value => value.replace(/\D/g, '').includes(digits)));
}
export function debtTotals(debts: DebtRecord[]) {
  return debts.reduce((sum, debt) => ({ received: sum.received + (debt.received ? debt.value : 0), pending: sum.pending + (debt.received ? 0 : debt.value) }), { received: 0, pending: 0 });
}