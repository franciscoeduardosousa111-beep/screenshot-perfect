import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { catalogServices, type ClientRecord, type Quote, type QuoteItem } from '@/mocks/clientsData';
import { professionals } from '@/mocks/data';
import { money } from '@/config/verticals';
import { useVertical } from '@/hooks/useVertical';
import { Modal } from '@/components/ui/custom/Modal';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Button } from '@/components/ui/custom/Button';
import { Table } from '@/components/ui/custom/Table';
import { RegionMap } from '@/components/regions/RegionMap';
import { quoteTotal } from '@/lib/nexo-rules';

export function QuoteForm({ client, onSave, onClose }: { client: ClientRecord; onSave: (quote: Quote) => void; onClose: () => void }) {
  const { config, t } = useVertical();
  const [description,setDescription] = useState(''); const [responsible,setResponsible] = useState(professionals[1] ?? ''); const [date,setDate] = useState('2026-11-28');
  const [service,setService] = useState(catalogServices[0]?.name ?? ''); const [value,setValue] = useState(String(catalogServices[0]?.value ?? 0));
  const [regions,setRegions] = useState<string[]>([]); const [items,setItems] = useState<QuoteItem[]>([]);
  const catalog = catalogServices.find(item => item.name === service);
  const title = config.tabLabels.orcamentos === 'Pedidos' ? 'Novo pedido' : 'Novo orçamento';
  return <Modal wide title={title} onClose={onClose}><form onSubmit={event => { event.preventDefault(); if (!items.length || !description.trim()) return; onSave({ id:Date.now(),description:description.trim(),responsible,date,status:'em aberto',items }); }}>
    <div className="form-grid"><label className="full">Descrição<Input autoFocus required value={description} onChange={event => setDescription(event.target.value)} /></label><label>Responsável<Select value={responsible} onChange={event => setResponsible(event.target.value)}>{professionals.slice(1).map(name => <option key={name}>{name}</option>)}</Select></label><label>Data<Input required type="date" value={date} onChange={event => setDate(event.target.value)} /></label></div>
    <div className="section-heading"><h3>Itens</h3><span className="cell-muted">{client.priceTable}</span></div>
    <div className="form-grid"><label>Serviço<Select aria-label="Serviço" value={service} onChange={event => { const next = catalogServices.find(item => item.name === event.target.value); setService(event.target.value); setValue(String(next?.value ?? 0)); }}>{catalogServices.map(item => <option key={item.name}>{item.name}</option>)}</Select></label><label>Valor (R$)<Input aria-label="Valor do item" type="number" min="0" step="0.01" value={value} onChange={event => setValue(event.target.value)} /><small>Custo: {money(catalog?.cost ?? 0)}</small></label></div>
    <RegionMap key={config.regionMap} compact variant={config.regionMap} selected={regions} onToggle={region => setRegions(previous => previous.includes(region) ? previous.filter(value => value !== region) : [...previous,region])} />
    <Button type="button" disabled={!catalog || value === '' || !Number.isFinite(Number(value)) || Number(value) < 0} onClick={() => { if (!catalog) return; setItems(previous => [...previous,{ id:Date.now(),service,table:client.priceTable,value:Number(value),cost:catalog.cost,professional:responsible,regions:config.regionMap === 'none' ? [] : regions }]); setRegions([]); }}><Plus size={15} />Adicionar item</Button>
    {items.length > 0 && <Table headers={['Serviço','Região','Valor','Ações']}>{items.map(item => <tr key={item.id}><td>{item.service}</td><td>{item.regions.join(', ') || '—'}</td><td>{money(item.value)}</td><td><Button type="button" variant="ghost" aria-label={`Remover item ${item.service}`} onClick={() => setItems(previous => previous.filter(value => value.id !== item.id))}><Trash2 size={15} /></Button></td></tr>)}</Table>}
    <div className="quote-total"><span>Total</span><strong>{money(quoteTotal(items))}</strong></div><div className="form-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button><Button variant="primary" type="submit" disabled={!items.length}>Salvar</Button></div>
  </form></Modal>;
}