import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { money } from '@/config/verticals';
import { accounts, type Cash, type Movement } from '@/mocks/financeiro';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Modal } from '@/components/ui/custom/Modal';
import { Badge } from '@/components/ui/custom/Badge';
import { cashBalance, cents, difference, differenceTone } from './model';
export function OpenCashForm({ cashes, onSave, onClose }: { cashes: Cash[]; onSave: (cash: Cash) => void; onClose: () => void }) {
 const available = accounts.filter(account => !cashes.some(cash => cash.account === account && !cash.closed));
 const [account, setAccount] = useState(available[0] ?? ''); const [value, setValue] = useState('0');
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); const amount = Number(value);
  if (!account || !available.includes(account) || !Number.isFinite(amount) || amount < 0) return;
  onSave({ id: Date.now(), account, initial: cents(amount) / 100, opened: new Date().toISOString(), openedBy: 'Francisco Sousa', closed: false, movements: [] });
 }
 return <Modal title="Abrir caixa" onClose={onClose}><form onSubmit={submit}><div className="form-grid"><label className="full">Conta<Select required value={account} onChange={e => setAccount(e.target.value)}>{available.map(item => <option key={item}>{item}</option>)}</Select></label><label className="full">Saldo inicial<Input required type="number" min="0" step="0.01" value={value} onChange={e => setValue(e.target.value)} /></label></div>{available.length === 0 && <p>Todas as contas já têm um caixa em aberto.</p>}<div className="form-actions"><Button type="button" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary" disabled={!account}><Check size={16} />Abrir caixa</Button></div></form></Modal>;
}
export function MovementForm({ type, balance, onSave, onClose }: { type: 'Aporte' | 'Retirada'; balance: number; onSave: (movement: Movement) => void; onClose: () => void }) {
 const [value, setValue] = useState(''); const [reason, setReason] = useState('');
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0 || !reason.trim() || (type === 'Retirada' && cents(amount) > cents(balance))) return;
  onSave({ id: Date.now(), type, value: cents(amount) / 100, reason: reason.trim(), date: new Date().toISOString() });
 }
 return <Modal title={type} onClose={onClose}><form onSubmit={submit}><div className="form-grid"><label className="full">Valor<Input autoFocus required type="number" min="0.01" step="0.01" {...(type === 'Retirada' ? { max: balance } : {})} value={value} onChange={e => setValue(e.target.value)} /></label><label className="full">Motivo<Input required maxLength={150} value={reason} onChange={e => setReason(e.target.value)} /></label></div><p>Saldo atual: {money(balance)}</p><div className="form-actions"><Button type="button" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary"><Check size={16} />Confirmar {type.toLocaleLowerCase('pt-BR')}</Button></div></form></Modal>;
}
export function CloseCashForm({ cash, onSave, onClose }: { cash: Cash; onSave: (cash: Cash) => void; onClose: () => void }) {
 const system = cashBalance(cash); const [counted, setCounted] = useState(''); const amount = Number(counted);
 const valid = counted !== '' && Number.isFinite(amount) && amount >= 0;
 const delta = difference(amount, system);
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); if (!valid || cash.closed) return;
  onSave({ ...cash, closed: true, counted: cents(amount) / 100, closedAt: new Date().toISOString() });
 }
 return <Modal title="Quebra de caixa" onClose={onClose}><form onSubmit={submit}><div className="form-grid"><label>Valor do sistema<Input value={money(system)} readOnly /></label><label>Valor contado<Input autoFocus required type="number" min="0" step="0.01" value={counted} onChange={e => setCounted(e.target.value)} /></label></div><div className="finance-difference"><span>Diferença</span>{valid ? <Badge tone={differenceTone(delta)}>{delta === 0 ? 'Conferido' : delta < 0 ? 'Falta' : 'Sobra'} · {money(Math.abs(delta))}</Badge> : <span className="cell-muted">Aguardando contagem</span>}</div><div className="form-actions"><Button type="button" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary" disabled={!valid}><Check size={16} />Confirmar fechamento</Button></div></form></Modal>;
}