import { useState } from 'react';
import { Plus, TrendingUp } from 'lucide-react';
import { initialOpportunities, type FunnelKey, type Opportunity } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Button } from '@/components/ui/custom/Button';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Input } from '@/components/ui/custom/Input';
import { Modal } from '@/components/ui/custom/Modal';
import { defaultStages, moveOpportunity, stageItems } from '@/lib/nexo-rules';
import { OpportunityForm } from './OpportunityForm';
import { SalesColumn } from './SalesColumn';

export function SalesBoard() {
  const { t } = useVertical(); const [items,setItems] = useState(initialOpportunities); const [funnel,setFunnel] = useState<FunnelKey>('venda'); const [stages,setStages] = useState<Record<FunnelKey,string[]>>(() => ({ venda:[...defaultStages.venda],agendamento:[...defaultStages.agendamento],personalizado:[...defaultStages.personalizado] }));
  const [creating,setCreating] = useState(false); const [stageForm,setStageForm] = useState<{ funnel: FunnelKey; old: string | null } | null>(null); const [stageName,setStageName] = useState(''); const [stageError,setStageError] = useState(''); const [dragging,setDragging] = useState<number | null>(null);
  const labels: Record<FunnelKey,string> = { venda:`Funil de ${t('venda').toLowerCase()}`,agendamento:`Funil de ${t('agendamento').toLowerCase()}`,personalizado:'Funil personalizado' };
  const move = (id: number, stage: string) => setItems(previous => moveOpportunity(previous,id,funnel,stage,stages[funnel]));
  function openStage(old: string | null) { setStageForm({ funnel,old }); setStageName(old ?? ''); setStageError(''); }
  function saveStage() {
    if (!stageForm) return; const name = stageName.trim(); const current = stages[stageForm.funnel];
    if (!name) { setStageError('Informe o nome da etapa.'); return; }
    if (current.some(stage => stage !== stageForm.old && stage.toLocaleLowerCase('pt-BR') === name.toLocaleLowerCase('pt-BR'))) { setStageError('Já existe uma etapa com esse nome.'); return; }
    setStages(previous => ({ ...previous,[stageForm.funnel]:stageForm.old ? current.map(stage => stage === stageForm.old ? name : stage) : [...current,name] }));
    if (stageForm.old) setItems(previous => previous.map(item => item.funnel === stageForm.funnel && item.stage === stageForm.old ? { ...item,stage:name } : item));
    setStageForm(null);
  }
  function saveOpportunity(item: Omit<Opportunity,'stage'>) {
    const first = stages[item.funnel][0]; if (!first) return;
    setItems(previous => [{ ...item,stage:first },...previous]); setFunnel(item.funnel); setCreating(false);
  }
  return <main className="page sales-page"><div className="page-heading"><div><div className="heading-eyebrow">Cada oportunidade, no seu tempo</div><h1>{t('venda')}s</h1></div><Button variant="primary" onClick={() => setCreating(true)}><Plus size={17} />Criar oportunidade</Button></div>
    <Tabs items={Object.values(labels)} value={labels[funnel]} onChange={label => { const key = (Object.keys(labels) as FunnelKey[]).find(key => labels[key] === label); if (key) setFunnel(key); }} />
    <div className="sales-summary"><TrendingUp size={15} /><span>{items.filter(item => item.funnel === funnel).length} oportunidades</span></div>
    <div className={`sales-board ${dragging !== null ? 'dragging' : ''}`}>{stages[funnel].map(stage => <SalesColumn key={`${funnel}-${stage}`} name={stage} items={stageItems(items,funnel,stage)} stages={stages[funnel]} onMove={move} onDragStart={setDragging} onRename={() => openStage(stage)} onDelete={() => { if (stageItems(items,funnel,stage).length) return; setStages(previous => ({...previous,[funnel]:previous[funnel].filter(value => value !== stage)})); }} />)}<Button className="add-stage" variant="ghost" onClick={() => openStage(null)}><Plus size={18} />Criar nova etapa</Button></div>
    {creating && <OpportunityForm initialFunnel={funnel} onClose={() => setCreating(false)} onSave={saveOpportunity} />}
    {stageForm && <Modal title={stageForm.old ? 'Renomear etapa' : 'Criar nova etapa'} onClose={() => setStageForm(null)}><form onSubmit={event => { event.preventDefault(); saveStage(); }}><label className="stage-name-field">Nome<Input autoFocus value={stageName} aria-invalid={Boolean(stageError)} onChange={event => setStageName(event.target.value)} /></label>{stageError && <p className="field-error" role="alert">{stageError}</p>}<div className="form-actions"><Button type="button" onClick={() => setStageForm(null)}>Cancelar</Button><Button type="submit" variant="primary">Salvar</Button></div></form></Modal>}
  </main>;
}