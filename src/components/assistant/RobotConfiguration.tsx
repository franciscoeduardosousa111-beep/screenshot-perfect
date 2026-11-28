import { Save } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import type { RobotConfig } from '@/mocks/robo';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Toggle } from '@/components/ui/custom/Toggle';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { catalogLabel } from './model';
export function RobotConfiguration({ config, version, onChange, onSave }: { config: RobotConfig; version: number; onChange: (config: RobotConfig) => void; onSave: () => void }) {
 const { t, key } = useVertical();
 const toggles: { key: 'anytime' | 'scheduling' | 'registration' | 'escalation'; label: string }[] = [{ key: 'anytime', label: 'Responder a qualquer hora' }, { key: 'scheduling', label: 'Agendar e remarcar' }, { key: 'registration', label: `Cadastrar ${t('clientes').toLocaleLowerCase('pt-BR')} novos pedindo nome, celular e documento` }, { key: 'escalation', label: 'Escalar para humano quando pedido ou quando não souber' }];
 const fields = [{ key: 'business', label: 'Negócio' }, { key: 'catalog', label: catalogLabel(key) }, { key: 'prices', label: 'Preços' }, { key: 'hours', label: 'Horários' }, { key: 'faq', label: 'Perguntas frequentes' }, { key: 'urgency', label: 'Regras de urgência' }];
 return <form className="assistant-config" onSubmit={e => { e.preventDefault(); if (config.name.trim()) onSave(); }}><div className="form-grid"><label>Nome do robô<Input required value={config.name} onChange={e => onChange({ ...config, name: e.target.value })} /></label><label>Tom de voz<Select aria-label="Tom de voz" value={config.tone} onChange={e => onChange({ ...config, tone: e.target.value })}>{['Acolhedor','Objetivo','Formal'].map(tone => <option key={tone}>{tone}</option>)}</Select></label></div><div className="assistant-switches">{toggles.map(toggle => <div className="task-row" key={toggle.key}><span>{toggle.label}</span><Toggle label={toggle.label} checked={config[toggle.key]} onChange={checked => onChange({ ...config, [toggle.key]: checked })} /></div>)}</div><div className="section-heading finance-foot"><h2>Base de conhecimento</h2><Badge>v{version}</Badge></div><div className="knowledge-list">{fields.map(field => <details key={field.key}><summary>{field.label}</summary><textarea aria-label={field.label} className="input" rows={4} value={config.knowledge[field.key] ?? ''} onChange={e => onChange({ ...config, knowledge: { ...config.knowledge, [field.key]: e.target.value } })} /></details>)}</div><div className="form-actions"><Button type="submit" variant="primary"><Save size={16} />Salvar configuração</Button></div></form>;
}