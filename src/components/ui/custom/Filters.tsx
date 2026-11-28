import { useState } from 'react';
import { CalendarDays, Download, SlidersHorizontal, Search } from 'lucide-react';
import { Button } from './Button';
import { Input } from './Input';
import { Modal } from './Modal';
export function exportData(name: string, rows: string[][]) { const blob = new Blob(['\uFEFF' + rows.map(row => row.join(';')).join('\n')], { type: 'text/csv;charset=utf-8' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `${name}.csv`; a.click(); URL.revokeObjectURL(url); }
export function Filters({ onSearch, onPeriod, onExport }: { onSearch?: (value: string) => void; onPeriod?: (start: string, end: string) => void; onExport?: () => void }) {
 const [open, setOpen] = useState(false); const [start, setStart] = useState('2026-11-01'); const [end, setEnd] = useState('2026-11-30'); const [period, setPeriod] = useState('01 nov – 30 nov, 2026');
 return <><div className="filters"><Button onClick={() => setOpen(true)}><CalendarDays size={16} />{period}</Button>{onSearch && <div className="search-input"><Search size={16} /><Input placeholder="Buscar..." aria-label="Buscar" onChange={e => onSearch(e.target.value)} /></div>}<Button onClick={() => setOpen(true)}><SlidersHorizontal size={15} />Filtrar</Button>{onExport && <Button onClick={onExport}><Download size={15} />Exportar</Button>}</div>{open && <Modal title="Filtrar período" onClose={() => setOpen(false)}><div className="form-grid"><label>De<Input type="date" value={start} onChange={e => setStart(e.target.value)} /></label><label>Até<Input type="date" min={start} value={end} onChange={e => setEnd(e.target.value)} /></label></div><Button variant="primary" onClick={() => { if (end < start) return; onPeriod?.(start, end); setPeriod(`${start.split('-').reverse().join('/')} – ${end.split('-').reverse().join('/')}`); setOpen(false); }}>Aplicar filtros</Button></Modal>}</>;
}
