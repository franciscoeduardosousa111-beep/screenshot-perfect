import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, Wallet, Plus, ChevronDown } from 'lucide-react';
import { money } from '@/config/verticals';
import type { Entry } from '@/mocks/financeiro';
import { StatCard } from '@/components/ui/custom/StatCard';
import { Filters } from '@/components/ui/custom/Filters';
import { Table } from '@/components/ui/custom/Table';
import { Badge } from '@/components/ui/custom/Badge';
import { Button } from '@/components/ui/custom/Button';
import { EntryForm } from './EntryForm';
import { totals, displayDate } from './model';
export function CashFlow({ entries, onSave, onNotify }: { entries: Entry[]; onSave: (entry: Entry) => void; onNotify: (message: string) => void }) {
 const [search, setSearch] = useState(''); const [range, setRange] = useState({ start: '2026-11-01', end: '2026-11-30' });
 const [menu, setMenu] = useState(false); const [form, setForm] = useState<Entry['type'] | null>(null);
 const periodEntries = entries.filter(entry => entry.due >= range.start && entry.due <= range.end);
 const visible = periodEntries.filter(entry => `${entry.description} ${entry.category} ${entry.status}`.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR'))).sort((a, b) => a.due.localeCompare(b.due));
 const summary = totals(periodEntries); const received = totals(periodEntries, true);
 return <>
  <div className="stats-grid finance-stats"><StatCard label="Receitas" value={money(summary.receitas)} note={`${money(received.receitas)} recebidos`} icon={<ArrowDownLeft size={18} />} tone="success" /><StatCard label="Despesas" value={money(summary.despesas)} note={`${money(received.despesas)} pagos`} icon={<ArrowUpRight size={18} />} tone="danger" /><StatCard label="Saldo do período" value={money(summary.saldo)} note={`${money(received.saldo)} realizado`} icon={<Wallet size={18} />} tone="info" /></div>
  <div className="customers-toolbar"><Filters onSearch={setSearch} onPeriod={(start, end) => setRange({ start, end })} onExport={() => onNotify('Exportação simulada.')} /><div className="finance-add"><Button variant="primary" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu(!menu)} onKeyDown={e => { if (e.key === 'Escape') setMenu(false); }}><Plus size={16} />Adicionar<ChevronDown size={14} /></Button>{menu && <div className="dropdown" role="menu"><Button role="menuitem" variant="ghost" onClick={() => { setForm('Despesa'); setMenu(false); }}><ArrowUpRight size={15} />Nova despesa</Button><Button role="menuitem" variant="ghost" onClick={() => { setForm('Receita'); setMenu(false); }}><ArrowDownLeft size={15} />Novo recebimento</Button></div>}</div></div>
  <Table headers={['Vencimento', 'Descrição', 'Categoria', 'Tipo', 'Previsto', 'Pago', 'Situação']}>{visible.map(entry => <tr key={entry.id}><td>{displayDate(entry.due)}</td><td>{entry.description}</td><td className="cell-muted">{entry.category}</td><td><Badge tone={entry.type === 'Receita' ? 'success' : 'danger'}>{entry.type}</Badge></td><td>{money(entry.expected)}</td><td>{money(entry.paid)}</td><td><Badge tone={entry.status === 'pago' ? 'success' : entry.status === 'pendente' ? 'warning' : 'danger'}>{entry.status === 'pago' ? 'Pago' : entry.status === 'pendente' ? 'Pendente' : 'Atrasado'}</Badge></td></tr>)}{visible.length === 0 && <tr><td colSpan={7} className="finance-empty">Nenhum lançamento neste período.</td></tr>}</Table>
  <div className="sales-summary finance-foot">{visible.length} lançamentos</div>
  {form && <EntryForm type={form} onClose={() => setForm(null)} onSave={entry => { onSave(entry); setForm(null); onNotify('Lançamento salvo.'); }} />}
 </>;
}