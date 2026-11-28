import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Plus, MessageCircle, Pencil, ArrowUpRight, Users } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import type { ClientRecord } from '@/mocks/clientsData';
import { Button } from '@/components/ui/custom/Button';
import { Table } from '@/components/ui/custom/Table';
import { Filters, exportData } from '@/components/ui/custom/Filters';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { Modal } from '@/components/ui/custom/Modal';
import { useCustomers } from './CustomersProvider';
import { ClientForm } from './ClientForm';
import { initials, matchClient } from './model';

export function CustomersList() {
  const { t } = useVertical(); const { clients, save } = useCustomers();
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(false); const [editing, setEditing] = useState<ClientRecord | undefined>();
  const [preview, setPreview] = useState<ClientRecord | null>(null);
  const filtered = clients.filter(client => matchClient(client, search));
  return <main className="page customers-page">
    <div className="page-heading"><div><div className="heading-eyebrow">Cada relacionamento começa com um bom cadastro</div><h1>{t('clientes')}</h1></div><Button variant="primary" onClick={() => { setEditing(undefined); setForm(true); }}><Plus size={17} />Novo</Button></div>
    <div className="customers-toolbar"><Filters onSearch={setSearch} onExport={() => exportData('clientes', [['Nome', 'Código', 'Idade', 'Documento', 'Celular'], ...filtered.map(client => [client.name, client.code, String(client.age), client.document, client.phone])])} /><span className="record-count"><Users size={15} />{filtered.length} {t('clientes').toLowerCase()}</span></div>
    {filtered.length ? <Table headers={['Nome', 'Código', 'Idade', 'Documento', 'Celular', 'Ações']}>
      {filtered.map(client => <tr key={client.id}>
        <td><Link className="client-name" to="/clientes/$id" params={{ id: String(client.id) }}><span className="avatar">{initials(client.name)}</span><strong>{client.name}</strong></Link></td>
        <td className="cell-muted">{client.code}</td><td>{client.age ? `${client.age} anos` : '—'}</td><td className="cell-muted">{client.document || '—'}</td><td>{client.phone}</td>
        <td><div className="row-actions"><Button variant="ghost" aria-label={`WhatsApp de ${client.name}`} title="Prévia no WhatsApp" onClick={() => setPreview(client)}><MessageCircle size={16} /></Button><Button variant="ghost" aria-label={`Editar ${client.name}`} title="Editar cadastro" onClick={() => { setEditing(client); setForm(true); }}><Pencil size={15} /></Button><Link to="/clientes/$id" params={{ id: String(client.id) }} className="button button-ghost" aria-label={`Abrir ficha de ${client.name}`} title="Abrir ficha"><ArrowUpRight size={17} /></Link></div></td>
      </tr>)}
    </Table> : <EmptyState title="Nenhum resultado encontrado" description="Nenhum cadastro corresponde à busca." />}
    {form && <ClientForm {...(editing ? { initial: editing } : {})} onClose={() => setForm(false)} onSave={client => { save(client); setForm(false); }} />}
    {preview && <Modal title="Prévia da mensagem no WhatsApp" onClose={() => setPreview(null)}><div className="message-preview">Olá, {preview.name}! Tudo bem? Estamos à disposição para cuidar do seu próximo atendimento.</div><div className="form-actions"><Button onClick={() => setPreview(null)}>Fechar prévia</Button></div></Modal>}
  </main>;
}