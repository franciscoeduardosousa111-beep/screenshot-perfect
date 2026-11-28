import { useState } from 'react';
import { Plus, Search, Image, ArrowDownWideNarrow } from 'lucide-react';
import { initialImages, type ClientImage } from '@/mocks/clientsData';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Modal } from '@/components/ui/custom/Modal';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { displayDate } from './model';

const accentClasses: Record<string,string> = { 'var(--primary)':'image-primary', 'var(--info)':'image-info', 'var(--violet)':'image-brand', 'var(--success)':'image-success' };
export function ClientImages() {
  const [images,setImages] = useState(initialImages); const [search,setSearch] = useState(''); const [order,setOrder] = useState('recent'); const [open,setOpen] = useState(false); const [detail,setDetail] = useState<ClientImage | null>(null);
  const [title,setTitle] = useState(''); const [category,setCategory] = useState(initialImages[0]?.category ?? ''); const [date,setDate] = useState('2026-11-28');
  const filtered = images.filter(item => `${item.title} ${item.category}`.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR'))).sort((a,b) => order === 'recent' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date));
  return <section><div className="section-heading"><h2>Imagens</h2><Button variant="primary" onClick={() => { setTitle(''); setOpen(true); }}><Plus size={16} />Novo</Button></div><div className="media-toolbar"><div className="search-input"><Search size={16} /><Input aria-label="Buscar imagens" placeholder="Buscar imagens..." value={search} onChange={event => setSearch(event.target.value)} /></div><label className="image-order"><ArrowDownWideNarrow size={16} /><Select aria-label="Ordenar imagens" value={order} onChange={event => setOrder(event.target.value)}><option value="recent">Mais recentes</option><option value="old">Mais antigas</option></Select></label></div>
    {filtered.length ? <div className="image-grid">{filtered.map(image => <article className="image-card" key={image.id}><Button variant="ghost" className={`image-art ${accentClasses[image.accent] ?? 'image-primary'}`} aria-label={`Ver imagem ${image.title}`} onClick={() => setDetail(image)}><span className="image-shape" /><Image size={36} /></Button><div><h3>{image.title}</h3><p>{image.category} · {displayDate(image.date)}</p></div></article>)}</div> : <EmptyState title="Nenhuma imagem encontrada" description="" />}
    {open && <Modal title="Nova imagem" onClose={() => setOpen(false)}><form onSubmit={event => { event.preventDefault(); setImages(previous => [{ id:Date.now(),title:title.trim(),category,date,accent:'var(--primary)' },...previous]); setOpen(false); }}><div className="form-grid"><label className="full">Título<Input autoFocus required value={title} onChange={event => setTitle(event.target.value)} /></label><label>Categoria<Select value={category} onChange={event => setCategory(event.target.value)}>{initialImages.map(image => <option key={image.id}>{image.category}</option>)}</Select></label><label>Data<Input required type="date" value={date} onChange={event => setDate(event.target.value)} /></label></div><div className="form-actions"><Button type="button" onClick={() => setOpen(false)}>Cancelar</Button><Button type="submit" variant="primary">Salvar</Button></div></form></Modal>}
    {detail && <Modal title={detail.title} onClose={() => setDetail(null)}><div className={`image-art image-preview ${accentClasses[detail.accent] ?? 'image-primary'}`}><span className="image-shape" /><Image size={56} /></div><p>{detail.category} · {displayDate(detail.date)}</p></Modal>}
  </section>;
}