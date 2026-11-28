import { useState } from 'react';
import { initialClients, leadSources, type FunnelKey, type LeadTemp, type Opportunity } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Modal } from '@/components/ui/custom/Modal';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Button } from '@/components/ui/custom/Button';

export function OpportunityForm({ initialFunnel, onClose, onSave }: { initialFunnel: FunnelKey; onClose: () => void; onSave: (item: Omit<Opportunity,'stage'>) => void }) {
  const { t } = useVertical(); const [client,setClient] = useState(initialClients[0]?.name ?? ''); const [value,setValue] = useState(''); const [source,setSource] = useState(leadSources[0] ?? ''); const [temp,setTemp] = useState<LeadTemp>('FRIO'); const [funnel,setFunnel] = useState<FunnelKey>(initialFunnel);
  return <Modal title="Criar oportunidade" onClose={onClose}><form onSubmit={event => { event.preventDefault(); const amount = Number(value); if (!client || !Number.isFinite(amount) || amount < 0) return; onSave({ id:Date.now(),client,title:`${t('venda')} — ${client}`,value:amount,source,temp,funnel,date:'2026-11-28' }); }}><div className="form-grid">
    <label className="full">{t('cliente')}<Select aria-label="Cliente da oportunidade" value={client} onChange={event => setClient(event.target.value)}>{initialClients.map(item => <option key={item.id}>{item.name}</option>)}</Select></label>
    <label>Valor (R$)<Input autoFocus type="number" min="0" step="0.01" required value={value} onChange={event => setValue(event.target.value)} /></label>
    <label>Origem<Select value={source} onChange={event => setSource(event.target.value)}>{leadSources.map(item => <option key={item}>{item}</option>)}</Select></label>
    <label>Temperatura<Select value={temp} onChange={event => { const next = event.target.value; if (next === 'FRIO' || next === 'MORNO' || next === 'QUENTE' || next === 'PRONTO') setTemp(next); }}>{['FRIO','MORNO','QUENTE','PRONTO'].map(item => <option key={item}>{item}</option>)}</Select></label>
    <label>Funil<Select value={funnel} onChange={event => { const next = event.target.value; if (next === 'venda' || next === 'agendamento' || next === 'personalizado') setFunnel(next); }}><option value="venda">Funil de {t('venda').toLowerCase()}</option><option value="agendamento">Funil de {t('agendamento').toLowerCase()}</option><option value="personalizado">Funil personalizado</option></Select></label>
  </div><div className="form-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary">Criar oportunidade</Button></div></form></Modal>;
}