import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowLeft, CalendarDays } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import type { ClientTabKey } from '@/config/verticals';
import { Badge } from '@/components/ui/custom/Badge';
import { Tabs } from '@/components/ui/custom/Tabs';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { useCustomers } from './CustomersProvider';
import { ClientForm } from './ClientForm';
import { ClientAbout } from './ClientAbout';
import { ClientDebts } from './ClientDebts';
import { ClientQuotes } from './ClientQuotes';
import { ClientServices } from './ClientServices';
import { ClientQuestionnaires } from './ClientQuestionnaires';
import { ClientImages } from './ClientImages';
import { ClientDocuments } from './ClientDocuments';
import { initials } from './model';

export function ClientDetail({ id }: { id: string }) {
  const { config, t } = useVertical(); const { clients, save } = useCustomers();
  const client = clients.find(item => String(item.id) === id);
  const [tab, setTab] = useState<ClientTabKey>('sobre'); const [editing, setEditing] = useState(false);
  const active = config.clientTabs.includes(tab) ? tab : 'sobre';
  useEffect(() => { if (!config.clientTabs.includes(tab)) setTab('sobre'); }, [config.clientTabs, tab]);
  if (!client) return <main className="page"><EmptyState title={`${t('cliente')} não encontrado`} description="O cadastro solicitado não está disponível." /><Link className="button button-ghost" to="/clientes"><ArrowLeft size={16} />Voltar</Link></main>;
  return <main className="page client-detail">
    <div className="page-heading client-heading"><div className="client-identity"><span className="avatar avatar-large">{initials(client.name)}</span><div><div className="heading-eyebrow">Ficha de {t('cliente').toLowerCase()} · {client.code}</div><h1>{client.name}</h1><div className="client-badges"><Badge tone="brand">{client.priceTable}</Badge>{client.tags.map(tag => <Badge key={tag}>{tag}</Badge>)}</div></div></div><Link to="/clientes" className="button button-ghost"><ArrowLeft size={16} />Voltar</Link></div>
    <div className="next-booking"><CalendarDays size={16} /><span>Próximo agendamento</span><strong>{client.nextAppointment || 'Não agendado'}</strong></div>
    <Tabs items={config.clientTabs.map(key => config.tabLabels[key])} value={config.tabLabels[active]} onChange={label => { const key = config.clientTabs.find(key => config.tabLabels[key] === label); if (key) setTab(key); }} />
    <div hidden={active !== 'sobre'}><ClientAbout client={client} onEdit={() => setEditing(true)} /></div>
    <div hidden={active !== 'debitos'}><ClientDebts key={id} /></div>
    <div hidden={active !== 'orcamentos'}><ClientQuotes key={id} client={client} /></div>
    <div hidden={active !== 'servicos'}><ClientServices key={id} /></div>
    <div hidden={active !== 'questionario'}><ClientQuestionnaires key={id} /></div>
    <div hidden={active !== 'imagens'}><ClientImages key={id} /></div>
    <div hidden={active !== 'documentos'}><ClientDocuments key={id} /></div>
    {editing && <ClientForm initial={client} onClose={() => setEditing(false)} onSave={updated => { save(updated); setEditing(false); }} />}
  </main>;
}