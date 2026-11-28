import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { LayoutDashboard, FileChartColumn, ListTodo } from 'lucide-react';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Filters } from '@/components/ui/custom/Filters';
import { Overview } from '@/components/dashboard/Overview';
import { Reports, Tasks } from '@/components/dashboard/ReportsTasks';
export const Route = createFileRoute('/')({ head: () => ({ meta: [{ title: 'Indicadores | Nexo Business' }, { name: 'description', content: 'Indicadores financeiros, metas, relatórios e tarefas do seu negócio.' }, { property: 'og:title', content: 'Indicadores | Nexo Business' }, { property: 'og:description', content: 'Acompanhe o desempenho do seu negócio em um só lugar.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Index });
function Index() {
 const [tab, setTab] = useState('Indicadores'); const [range, setRange] = useState({ start: '2026-11-01', end: '2026-11-30' });
 return <main className="page"><div className="page-heading"><div><div className="heading-eyebrow">Seu negócio, em perspectiva</div><h1>Indicadores</h1><p>Um panorama dos resultados e das oportunidades do seu negócio.</p></div><Filters onPeriod={(start, end) => setRange({ start, end })} /></div><Tabs items={['Indicadores','Relatórios','Tarefas']} value={tab} onChange={setTab} />{tab === 'Indicadores' ? <Overview {...range} /> : tab === 'Relatórios' ? <Reports /> : <Tasks />}</main>;
}
