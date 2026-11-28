import { useState, type FormEvent } from 'react';
import { Check } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import { initialClients, catalogServices } from '@/mocks/clientsData';
import { accounts, categories, methods, type Entry } from '@/mocks/financeiro';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Modal } from '@/components/ui/custom/Modal';
import { Button } from '@/components/ui/custom/Button';
import { cents } from './model';
export function EntryForm({ type, onClose, onSave }: { type: Entry['type']; onClose: () => void; onSave: (entry: Entry) => void }) {
 const { t } = useVertical();
 const [description, setDescription] = useState(''); const [value, setValue] = useState(''); const [due, setDue] = useState('2026-11-28');
 const [category, setCategory] = useState('Outros'); const [account, setAccount] = useState(accounts[0] ?? ''); const [method, setMethod] = useState('Pix');
 const [client, setClient] = useState(''); const [service, setService] = useState(''); const [note, setNote] = useState('');
 const income = type === 'Receita';
 function submit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault(); const amount = Number(value);
  if (!Number.isFinite(amount) || amount <= 0 || !due || note.length > 500 || (income ? !client || !service : !description.trim())) return;
  onSave({ id: Date.now(), due, description: income ? `${client} · ${service}` : description.trim(), category: income ? 'Serviços' : category, type, expected: cents(amount) / 100, paid: 0, status: due < '2026-11-28' ? 'atrasado' : 'pendente', account: income ? 'Conta principal' : account, method, note: note.trim() });
 }
 return <Modal title={income ? 'Novo recebimento' : 'Nova despesa'} onClose={onClose}><form onSubmit={submit}><div className="form-grid">
  {income ? <><label className="full">{t('cliente')}<Select aria-label={t('cliente')} required value={client} onChange={e => setClient(e.target.value)}><option value="">Selecionar {t('cliente').toLocaleLowerCase('pt-BR')}</option>{initialClients.map(item => <option key={item.id}>{item.name}</option>)}</Select></label><label className="full">Serviço<Select aria-label="Serviço" required value={service} onChange={e => { setService(e.target.value); const selected = catalogServices.find(item => item.name === e.target.value); setValue(selected ? String(selected.value) : ''); }}><option value="">Selecionar serviço</option>{catalogServices.map(item => <option key={item.name}>{item.name}</option>)}</Select></label></> : <label className="full">Descrição<Input autoFocus required maxLength={150} value={description} onChange={e => setDescription(e.target.value)} /></label>}
  <label>Valor<Input required type="number" min="0.01" step="0.01" value={value} onChange={e => setValue(e.target.value)} /></label>
  <label>Vencimento<Input required type="date" value={due} onChange={e => setDue(e.target.value)} /></label>
  {!income && <><label>Categoria<Select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(item => <option key={item}>{item}</option>)}</Select></label><label>Conta<Select value={account} onChange={e => setAccount(e.target.value)}>{accounts.map(item => <option key={item}>{item}</option>)}</Select></label><label className="full">Meio de pagamento<Select value={method} onChange={e => setMethod(e.target.value)}>{methods.map(item => <option key={item}>{item}</option>)}</Select></label></>}
  <label className="full">Observação<textarea className="input" rows={3} maxLength={500} value={note} onChange={e => setNote(e.target.value)} /><small className="finance-counter">{note.length}/500</small></label>
 </div><div className="form-actions"><Button type="button" onClick={onClose}>Cancelar</Button><Button variant="primary" type="submit"><Check size={16} />Salvar</Button></div></form></Modal>;
}