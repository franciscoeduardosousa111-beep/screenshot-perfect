import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import { Card } from '@/components/ui/custom/Card';
import { Button } from '@/components/ui/custom/Button';
import { Filters, exportData } from '@/components/ui/custom/Filters';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { Modal } from '@/components/ui/custom/Modal';
import { appointments, clients } from '@/mocks/data';
export function Reports() {
 const { t, config } = useVertical(); const groups = [t('clientes'), ...(config.modules.includes('agenda') ? [t('agendamentos')] : []), ...(config.modules.includes('vendas') ? ['Vendas'] : []), 'Financeiro', 'Marketing']; const [group, setGroup] = useState(groups[0] ?? 'Financeiro');
 return <div className="reports-layout"><div className="reports-nav">{groups.map(g => <Button key={g} variant={group === g ? 'brand' : 'ghost'} onClick={() => setGroup(g)}>{g}<ChevronRight size={14} /></Button>)}</div><div><div className="page-heading"><h2>Relatórios de {group.toLowerCase()}</h2><Filters onExport={() => exportData('relatorio', [['Grupo', 'Registros'], [group, '0']])} /></div><EmptyState title="Nenhum relatório gerado" description="Não há relatórios disponíveis para o período selecionado." /></div></div>;
}
export function Tasks() {
 const { t } = useVertical(); const [detail, setDetail] = useState<string | null>(null);
 return <><div className="dashboard-grid"><Card><h2>{t('agendamentos')} cancelados da semana</h2>{appointments.filter(a => a.status === 'cancelada').map(a => <div className="task-row" key={a.id}><div><strong>{a.client}</strong><small>{a.date.split('-').reverse().join('/')} · {a.professional}</small></div><Button onClick={() => setDetail(`${a.client} — ${a.note}`)}>Ver<ChevronRight size={14} /></Button></div>)}</Card><Card><h2>Painel de pendências</h2>{[['Aniversariantes', '12 nos próximos 30 dias'], ['Débitos em atraso', '8 pagamentos pendentes'], [`Novos ${t('clientes').toLowerCase()} no mês`, '18 novos cadastros']].map(([title, note]) => <div className="task-row" key={title}><div><strong>{title}</strong><small>{note}</small></div><Button onClick={() => setDetail(title ?? '')}>Ver<ChevronRight size={14} /></Button></div>)}</Card></div>{detail && <Modal title={detail} onClose={() => setDetail(null)}>{clients.slice(0,4).map(client => <div className="task-row" key={client}>{client}<span className="text-muted-foreground">Pendente</span></div>)}</Modal>}</>;
}
