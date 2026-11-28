import { useState } from 'react';
import { Plus, Check, CircleDollarSign } from 'lucide-react';
import { initialDebts, type DebtRecord } from '@/mocks/clientsData';
import { money } from '@/config/verticals';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Modal } from '@/components/ui/custom/Modal';
import { Table } from '@/components/ui/custom/Table';
import { Badge } from '@/components/ui/custom/Badge';
import { Toggle } from '@/components/ui/custom/Toggle';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { debtTotals, displayDate } from './model';

export function ClientDebts() {
  const [debts, setDebts] = useState<DebtRecord[]>(initialDebts);
  const [showReceived, setShowReceived] = useState(false); const [open, setOpen] = useState(false);
  const [name, setName] = useState(''); const [value, setValue] = useState(''); const [date, setDate] = useState('2026-11-28');
  const totals = debtTotals(debts); const visible = debts.filter(debt => showReceived || !debt.received);
  return <section>
    <div className="debt-toolbar"><div className="toggle-label"><Toggle checked={showReceived} onChange={setShowReceived} label="Mostrar recebidos" /><span>Mostrar recebidos</span></div><Button variant="primary" onClick={() => { setName(''); setValue(''); setOpen(true); }}><Plus size={16} />Novo débito</Button></div>
    <div className="debt-totals"><div className="debt-total received"><span><CircleDollarSign size={16} />TOTAL RECEBIDO</span><strong>{money(totals.received)}</strong></div><div className="debt-total pending"><span><CircleDollarSign size={16} />TOTAL A RECEBER</span><strong>{money(totals.pending)}</strong></div></div>
    {visible.length ? <Table headers={['Data', 'Nome', 'Valor', 'Status', 'Ações']}>{visible.map(debt => <tr key={debt.id}><td className="cell-muted">{displayDate(debt.date)}</td><td>{debt.name}</td><td><strong>{money(debt.value)}</strong></td><td><Badge tone={debt.received ? 'success' : 'danger'}>{debt.received ? 'Recebido' : 'A receber'}</Badge></td><td>{!debt.received && <Button variant="ghost" aria-label={`Marcar como recebido: ${debt.name}`} onClick={() => setDebts(previous => previous.map(item => item.id === debt.id ? { ...item, received: true } : item))}><Check size={15} />Marcar como recebido</Button>}</td></tr>)}</Table> : <EmptyState title="Nenhum débito a receber" description="Todos os débitos foram recebidos." />}
    {open && <Modal title="Novo débito" onClose={() => setOpen(false)}><form onSubmit={event => { event.preventDefault(); const amount = Number(value); if (!name.trim() || !Number.isFinite(amount) || amount <= 0 || !date) return; setDebts(previous => [{ id: Date.now(), name: name.trim(), value: amount, date, received: false }, ...previous]); setOpen(false); }}><div className="form-grid"><label className="full">Descrição<Input autoFocus required value={name} onChange={event => setName(event.target.value)} /></label><label>Valor (R$)<Input required type="number" min="0.01" step="0.01" value={value} onChange={event => setValue(event.target.value)} /></label><label>Vencimento<Input required type="date" value={date} onChange={event => setDate(event.target.value)} /></label></div><div className="form-actions"><Button type="button" variant="ghost" onClick={() => setOpen(false)}>Cancelar</Button><Button variant="primary" type="submit">Salvar</Button></div></form></Modal>}
  </section>;
}