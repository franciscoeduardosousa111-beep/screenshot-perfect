import { useEffect, useState } from 'react';
import { Copy, Save } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import { initialRobot, initialObjections } from '@/mocks/robo';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { RobotConfiguration } from './RobotConfiguration';
import { Simulator } from './Simulator';
import { AssistantOverview } from './AssistantOverview';
import { buildPrompt, catalogLabel } from './model';
export function Assistant() {
 const { key, t } = useVertical(); const [tab, setTab] = useState('Visão geral'); const [draft, setDraft] = useState(initialRobot); const [saved, setSaved] = useState(initialRobot); const [version, setVersion] = useState(1);
 const [objections, setObjections] = useState(initialObjections); const [notice, setNotice] = useState('');
 useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3000); return () => window.clearTimeout(timer); }, [notice]);
 return <main className="page assistant-page"><div className="page-heading"><div><div className="heading-eyebrow">Uma conversa, novas possibilidades</div><h1>Atendente IA</h1></div><Badge>v{version}</Badge></div><Tabs items={['Visão geral','Configuração','Simulador','Objeções','Prompt']} value={tab} onChange={setTab} />
 {tab === 'Visão geral' && <AssistantOverview />}
 <section hidden={tab !== 'Configuração'}><RobotConfiguration config={draft} version={version} onChange={setDraft} onSave={() => { setSaved({ ...draft, name: draft.name.trim(), knowledge: { ...draft.knowledge } }); setVersion(previous => previous + 1); setNotice('Configuração salva.'); }} /></section>
 <section hidden={tab !== 'Simulador'}><Simulator /></section>
 {tab === 'Objeções' && <div className="objections-grid">{objections.map(item => <article className="objection-card" key={item.id}><h2>{item.title}</h2><textarea aria-label={`Resposta: ${item.title}`} className="input" rows={5} value={item.response} onChange={e => setObjections(previous => previous.map(objection => objection.id === item.id ? { ...objection, response: e.target.value } : objection))} /><Button variant="primary" onClick={() => setNotice('Resposta salva.')}><Save size={16} />Salvar</Button></article>)}</div>}
 {tab === 'Prompt' && <section><div className="section-heading"><h2>Prompt · v{version}</h2><Button onClick={() => setNotice('Cópia simulada.')}><Copy size={16} />Copiar</Button></div><pre className="demo-code" aria-label="Prompt somente leitura">{buildPrompt(saved, catalogLabel(key), t('clientes').toLocaleLowerCase('pt-BR'))}</pre></section>}
 <div role="status" aria-live="polite" className={notice ? 'finance-notice' : 'sr-only'}>{notice}</div></main>;
}