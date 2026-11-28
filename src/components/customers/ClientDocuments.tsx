import { useState } from 'react';
import { FileText, Plus, History } from 'lucide-react';
import { initialDocuments, type ClientDocument } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Badge } from '@/components/ui/custom/Badge';
import { Modal } from '@/components/ui/custom/Modal';
import { Table } from '@/components/ui/custom/Table';
import { allowedDocuments } from '@/lib/nexo-rules';
import { displayDate } from './model';

export function ClientDocuments() {
  const { config } = useVertical(); const [documents,setDocuments] = useState(initialDocuments); const [creating,setCreating] = useState<ClientDocument['type'] | null>(null); const [history,setHistory] = useState<ClientDocument['type'] | null>(null); const [title,setTitle] = useState(''); const [date,setDate] = useState('2026-11-28');
  const types = allowedDocuments(config.regionMap);
  const activeCreating = creating && types.includes(creating) ? creating : null;
  const activeHistory = history && types.includes(history) ? history : null;
  return <section><div className="section-heading"><h2>Documentos</h2></div><div className="document-grid">{types.map(type => { const items = documents.filter(item => item.type === type); const latest = [...items].sort((a,b) => b.date.localeCompare(a.date))[0]; return <article className="document-card" key={type}><div className="document-icon"><FileText size={24} /></div><h3>{type}</h3><p>{latest?.title ?? 'Nenhum documento'}</p><div className="document-meta"><span>{latest ? displayDate(latest.date) : '—'}</span>{latest && <Badge tone={latest.status === 'Assinado' ? 'success' : 'info'}>{latest.status}</Badge>}</div><div className="document-actions"><Button onClick={() => { setCreating(type); setTitle(''); }}><Plus size={14} />Novo</Button><Button variant="ghost" onClick={() => setHistory(type)}><History size={14} />Ver histórico</Button></div></article>; })}</div>
    {activeCreating && <Modal title={`Novo documento — ${activeCreating}`} onClose={() => setCreating(null)}><form onSubmit={event => { event.preventDefault(); setDocuments(previous => [{ id:Date.now(),type:activeCreating,title:title.trim(),date,status:'Emitido' },...previous]); setCreating(null); }}><div className="form-grid"><label className="full">Título<Input autoFocus required value={title} onChange={event => setTitle(event.target.value)} /></label><label className="full">Data<Input type="date" required value={date} onChange={event => setDate(event.target.value)} /></label></div><div className="form-actions"><Button type="button" onClick={() => setCreating(null)}>Cancelar</Button><Button type="submit" variant="primary">Salvar</Button></div></form></Modal>}
    {activeHistory && <Modal wide title={`Histórico — ${activeHistory}`} onClose={() => setHistory(null)}><Table headers={['Título','Data','Status']}>{documents.filter(item => item.type === activeHistory).sort((a,b) => b.date.localeCompare(a.date)).map(item => <tr key={item.id}><td>{item.title}</td><td>{displayDate(item.date)}</td><td><Badge tone={item.status === 'Assinado' ? 'success' : 'info'}>{item.status}</Badge></td></tr>)}</Table></Modal>}
  </section>;
}