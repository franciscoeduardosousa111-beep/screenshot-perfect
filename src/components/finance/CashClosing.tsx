import { useState } from 'react';
import { Plus, ArrowDownLeft, ArrowUpRight, Eye, LockKeyhole } from 'lucide-react';
import { money } from '@/config/verticals';
import type { Cash } from '@/mocks/financeiro';
import { Button } from '@/components/ui/custom/Button';
import { Table } from '@/components/ui/custom/Table';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Modal } from '@/components/ui/custom/Modal';
import { Badge } from '@/components/ui/custom/Badge';
import { OpenCashForm, MovementForm, CloseCashForm } from './CashForms';
import { cashBalance, displayTime, appendMovement, difference, differenceTone } from './model';
export function CashClosing({ cashes, onSave, onNotify }: { cashes: Cash[]; onSave: (cash: Cash) => void; onNotify: (message: string) => void }) {
 const [tab, setTab] = useState('Em aberto'); const [opening, setOpening] = useState(false); const [selected, setSelected] = useState<number | null>(null);
 const [action, setAction] = useState<'Aporte' | 'Retirada' | 'Fechar' | null>(null);
 const visible = cashes.filter(cash => cash.closed === (tab === 'Fechado'));
 const cash = cashes.find(item => item.id === selected); const balance = cash ? cashBalance(cash) : 0;
 return <>
  <div className="section-heading"><div><h2>Fechamento de caixa</h2><p>{cashes.filter(item => !item.closed).length} caixas em aberto</p></div><Button variant="primary" onClick={() => setOpening(true)}><Plus size={16} />Abrir caixa</Button></div>
  <Tabs items={['Em aberto', 'Fechado']} value={tab} onChange={setTab} />
  <Table headers={['Conta', 'Abertura', 'Aberto por', 'Saldo inicial', 'Saldo atual', 'Ver caixa']}>{visible.map(item => <tr key={item.id}><td>{item.account}</td><td className="cell-muted">{displayTime(item.opened)}</td><td>{item.openedBy}</td><td>{money(item.initial)}</td><td>{money(cashBalance(item))}</td><td><Button variant="ghost" aria-label={`Ver caixa ${item.account}`} onClick={() => setSelected(item.id)}><Eye size={16} />Ver caixa</Button></td></tr>)}{visible.length === 0 && <tr><td colSpan={6} className="finance-empty">Nenhum caixa {tab === 'Fechado' ? 'fechado' : 'em aberto'}.</td></tr>}</Table>
  {opening && <OpenCashForm cashes={cashes} onClose={() => setOpening(false)} onSave={item => { onSave(item); setOpening(false); setTab('Em aberto'); onNotify('Caixa aberto.'); }} />}
  {cash && <Modal side title={cash.account} onClose={() => { setSelected(null); setAction(null); }}><Badge tone={cash.closed ? 'muted' : 'success'}>{cash.closed ? 'Fechado' : 'Em aberto'}</Badge><dl className="detail-list"><div><dt>Abertura · {cash.openedBy}</dt><dd>{displayTime(cash.opened)}</dd></div><div><dt>Saldo inicial</dt><dd>{money(cash.initial)}</dd></div><div><dt>Saldo atual</dt><dd className="finance-balance">{money(balance)}</dd></div></dl>
   <h3>Movimentações</h3><Table headers={['Movimentação', 'Valor']}>{cash.movements.map(m => <tr key={m.id}><td><Badge tone={m.type === 'Retirada' ? 'danger' : 'success'}>{m.type}</Badge><div className="finance-reason">{m.reason}<small>{displayTime(m.date)}</small></div></td><td>{m.type === 'Retirada' ? '− ' : '+ '}{money(m.value)}</td></tr>)}{cash.movements.length === 0 && <tr><td colSpan={2}>Nenhuma movimentação.</td></tr>}</Table>
   {!cash.closed ? <div className="drawer-actions finance-foot"><div className="filters"><Button onClick={() => setAction('Aporte')}><ArrowDownLeft size={16} />Aporte</Button><Button onClick={() => setAction('Retirada')}><ArrowUpRight size={16} />Retirada</Button></div><Button variant="primary" onClick={() => setAction('Fechar')}><LockKeyhole size={16} />Realizar fechamento</Button></div> : <div className="finance-foot"><p>Fechado em {cash.closedAt ? displayTime(cash.closedAt) : '—'}</p><p>Valor contado: {money(cash.counted ?? balance)}</p><Badge tone={differenceTone(difference(cash.counted ?? balance, balance))}>Diferença: {money(difference(cash.counted ?? balance, balance))}</Badge></div>}
  </Modal>}
  {cash && !cash.closed && (action === 'Aporte' || action === 'Retirada') && <MovementForm type={action} balance={balance} onClose={() => setAction(null)} onSave={movement => { onSave(appendMovement(cash, movement)); setAction(null); onNotify(`${movement.type} registrado.`); }} />}
  {cash && !cash.closed && action === 'Fechar' && <CloseCashForm cash={cash} onClose={() => setAction(null)} onSave={item => { onSave(item); setAction(null); setSelected(null); setTab('Fechado'); onNotify('Caixa fechado.'); }} />}
 </>;
}