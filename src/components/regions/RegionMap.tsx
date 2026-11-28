import { useState } from 'react';
import { X } from 'lucide-react';
import type { RegionVariant } from '@/config/verticals';
import { Button } from '@/components/ui/custom/Button';
import { Tabs } from '@/components/ui/custom/Tabs';
import { dentalRows } from '@/lib/nexo-rules';

type Zone = { id: string; label: string; x: number; y: number; w: number; h: number; forma: 'rect' | 'ellipse' };
const zone = (label: string, x: number, y: number, w: number, h: number, forma: Zone['forma'] = 'rect'): Zone => ({ id: label, label, x, y, w, h, forma });
const zones: Record<string, Zone[]> = {
  body: [zone('Cabeça',140,15,70,60,'ellipse'),zone('Pescoço',155,82,40,28),zone('Tórax',125,116,100,74),zone('Abdômen',125,196,100,60),zone('Braço direito',77,116,40,142),zone('Braço esquerdo',233,116,40,142),zone('Coxa direita',125,265,45,88),zone('Coxa esquerda',180,265,45,88),zone('Perna direita',125,362,45,96),zone('Perna esquerda',180,362,45,96)],
  back: [zone('Nuca',150,22,50,55,'ellipse'),zone('Costas superiores',120,87,110,100),zone('Lombar',120,197,110,62),zone('Glúteos',120,268,110,62),zone('Coxas',120,340,110,62),zone('Pernas',120,412,110,62)],
  animal: [zone('Cabeça',28,100,65,70,'ellipse'),zone('Pescoço',96,121,42,45),zone('Tórax',145,112,74,96,'ellipse'),zone('Abdômen',228,123,72,83,'ellipse'),zone('Dorso',145,78,155,26),zone('Patas dianteiras',150,218,44,95),zone('Patas traseiras',252,218,44,95),zone('Cauda',307,108,25,98)],
  vehicle: [zone('Frente',120,25,110,40),zone('Capô',120,75,110,60),zone('Teto',120,146,110,120),zone('Traseira',120,280,110,55),zone('Lateral esquerda',74,104,35,165),zone('Lateral direita',241,104,35,165),zone('Rodas dianteiras',48,75,35,70),zone('Rodas traseiras',267,273,35,70)],
};
export function RegionMap({ variant, selected, onToggle, statusById = {}, compact = false }: { variant: RegionVariant; selected: string[]; onToggle: (region: string) => void; statusById?: Record<string, 'aberto' | 'finalizado'>; compact?: boolean }) {
  const [mode, setMode] = useState('Permanentes'); const [view, setView] = useState('Frente'); const [tooth, setTooth] = useState<number | null>(null);
  if (variant === 'none') return null;
  const status = (id: string) => statusById[id] ?? Object.entries(statusById).find(([key]) => key.startsWith(`${id} (`))?.[1];
  const stateClass = (id: string) => selected.some(value => value === id || value.startsWith(`${id} (`)) ? 'selected' : status(id) === 'aberto' ? 'region-warning' : status(id) === 'finalizado' ? 'region-success' : '';
  const rows = dentalRows(mode === 'Decíduos');
  return <section className={`region-map ${compact ? 'compact' : ''}`} aria-label="Mapa de regiões">
    {selected.length > 0 && <div className="region-chips">{selected.map(region => <span className="region-chip" key={region}>{region}<Button variant="ghost" aria-label={`Remover ${region}`} onClick={() => onToggle(region)}><X size={12} /></Button></span>)}</div>}
    {variant === 'dental' ? <>
      <Tabs items={['Permanentes','Decíduos']} value={mode} onChange={value => { setMode(value); setTooth(null); }} />
      <div className="dental-scroll"><div className={`dental-grid ${mode === 'Decíduos' ? 'deciduous' : ''}`}>
        {rows.map((row,index) => <div className="dental-row" key={index}>{row.map((id,i) => <Button key={id} variant="ghost" className={`tooth ${i === row.length / 2 ? 'quadrant-start' : ''} ${stateClass(String(id))}`} aria-label={`Dente ${id}`} aria-expanded={tooth === id} onClick={() => setTooth(tooth === id ? null : id)}><span className="tooth-symbol" /><strong>{id}</strong>{status(String(id)) && <small>{status(String(id)) === 'aberto' ? 'Aberto' : 'Finalizado'}</small>}</Button>)}</div>)}
      </div></div>
      {tooth !== null && <div className="tooth-popover" role="group" aria-label={`Regiões do dente ${tooth}`}><strong>Dente {tooth}</strong><div className="region-chips">{['M','O/I','D','V','L/P','Dente inteiro'].map(surface => { const region = surface === 'Dente inteiro' ? String(tooth) : `${tooth} (${surface})`; return <Button key={surface} variant={selected.includes(region) ? 'primary' : 'default'} aria-pressed={selected.includes(region)} onClick={() => onToggle(region)}>{surface}</Button>; })}<Button variant="ghost" aria-label="Fechar regiões do dente" onClick={() => setTooth(null)}><X size={15} /></Button></div></div>}
    </> : <>
      {variant === 'body' && <Tabs items={['Frente','Costas']} value={view} onChange={setView} />}
      <svg className={`zone-map zone-${variant}`} viewBox={variant === 'animal' ? '0 0 350 335' : '0 0 350 490'} aria-label={`Regiões: ${variant === 'body' ? 'corpo' : variant === 'animal' ? 'animal' : 'veículo'}`}>
        {(zones[variant === 'body' && view === 'Costas' ? 'back' : variant] ?? []).map(item => <g key={item.id} role="button" tabIndex={0} aria-label={item.label} aria-pressed={selected.includes(item.label)} className={`map-zone ${stateClass(item.id)}`} onClick={() => onToggle(item.label)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onToggle(item.label); } }}>
          {item.forma === 'rect' ? <rect x={item.x} y={item.y} width={item.w} height={item.h} rx={8} /> : <ellipse cx={item.x+item.w/2} cy={item.y+item.h/2} rx={item.w/2} ry={item.h/2} />}
          <text x={item.x+item.w/2} y={item.y+item.h/2} textAnchor="middle" dominantBaseline="middle">{item.label.split(' ').map((word,i,words) => <tspan key={i} x={item.x+item.w/2} dy={i === 0 ? -(words.length-1)*5 : 10}>{word}</tspan>)}</text>
          <title>{item.label}{status(item.id) ? ` — ${status(item.id)}` : ''}</title>
        </g>)}
      </svg>
    </>}
  </section>;
}