import { ArrowDownLeft, ArrowUpRight, Equal, Minus } from 'lucide-react';
import { money } from '@/config/verticals';
import { methods, type Entry } from '@/mocks/financeiro';
import { Card } from '@/components/ui/custom/Card';
import { Table } from '@/components/ui/custom/Table';
import { totals } from './model';
export function Transactions({ entries }: { entries: Entry[] }) {
 const summary = totals(entries, true);
 return <><Card className="finance-reconciliation"><h2>Conferência de transações</h2><div className="finance-equation"><div><span><ArrowDownLeft size={15} />RECEITAS</span><strong className="text-success">{money(summary.receitas)}</strong></div><Minus size={18} /><div><span><ArrowUpRight size={15} />DESPESAS</span><strong className="text-danger">{money(summary.despesas)}</strong></div><Equal size={18} /><div><span>SALDO</span><strong className="text-info">{money(summary.saldo)}</strong></div></div></Card><Table headers={['Meio de pagamento', 'Receitas', 'Despesas', 'Saldo']}>{methods.map(method => { const row = totals(entries.filter(entry => entry.method === method), true); return <tr key={method}><td>{method}</td><td>{money(row.receitas)}</td><td>{money(row.despesas)}</td><td>{money(row.saldo)}</td></tr>; })}<tr className="finance-total"><td>Total</td><td>{money(summary.receitas)}</td><td>{money(summary.despesas)}</td><td>{money(summary.saldo)}</td></tr></Table></>;
}