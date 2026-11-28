import { useState } from 'react';
import { initialServices } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Badge } from '@/components/ui/custom/Badge';
import { Toggle } from '@/components/ui/custom/Toggle';
import { Button } from '@/components/ui/custom/Button';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { RegionMap } from '@/components/regions/RegionMap';
import { displayDate } from './model';

export function ClientServices() {
  const { config } = useVertical(); const [show,setShow] = useState(false); const [selected,setSelected] = useState<string[]>([]); const [filter,setFilter] = useState('Todos');
  const statusById = Object.fromEntries(initialServices.map(item => [item.region,item.status]));
  const items = initialServices.filter(item => (show || item.status !== 'finalizado') && (filter === 'Todos' || filter === 'Anotações' && item.note || filter === 'Aberto' && item.status === 'aberto' || filter === 'Finalizado' && item.status === 'finalizado'));
  return <section><div className="section-heading"><h2>{config.tabLabels.servicos}</h2><div className="toggle-label"><Toggle label="Mostrar finalizados" checked={show} onChange={setShow} /><span>Mostrar finalizados</span></div></div>
    <div className="service-layout"><RegionMap key={config.regionMap} variant={config.regionMap} selected={selected} onToggle={region => setSelected(previous => previous.includes(region) ? previous.filter(value => value !== region) : [...previous,region])} statusById={statusById} /><div><div className="service-filters">{['Todos','Aberto','Finalizado','Anotações'].map(value => <Button key={value} variant={filter === value ? 'primary' : 'default'} aria-pressed={filter === value} onClick={() => { setFilter(value); if (value === 'Finalizado') setShow(true); }}>{value}</Button>)}</div>
    {items.length ? items.map(item => <article className="service-row" key={item.id}><div className="section-heading"><h3>{item.name}</h3><Badge tone={item.status === 'aberto' ? 'warning' : 'success'}>{item.status === 'aberto' ? 'Aberto' : 'Finalizado'}</Badge></div><div className="service-meta"><span>{item.region}</span><span>{displayDate(item.date)}</span><span>{item.professional}</span></div><p>{item.note}</p></article>) : <EmptyState title="Nenhum serviço encontrado" description="" />}</div></div>
  </section>;
}