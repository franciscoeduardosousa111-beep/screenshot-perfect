import { useState } from 'react';
import { Plus, Check, X } from 'lucide-react';
import { initialQuotes, type ClientRecord, type Quote } from '@/mocks/clientsData';
import { money } from '@/config/verticals';
import { useVertical } from '@/hooks/useVertical';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { Table } from '@/components/ui/custom/Table';
import { QuoteForm } from './QuoteForm';
import { displayDate } from './model';
import { quoteTotal } from '@/lib/nexo-rules';

export function ClientQuotes({ client }: { client: ClientRecord }) {
  const { config } = useVertical(); const [quotes,setQuotes] = useState(initialQuotes); const [open,setOpen] = useState(false);
  const update = (id: number, status: Quote['status']) => setQuotes(previous => previous.map(item => item.id === id ? { ...item,status } : item));
  return <section><div className="section-heading"><h2>{config.tabLabels.orcamentos}</h2><Button variant="primary" onClick={() => setOpen(true)}><Plus size={16} />{config.tabLabels.orcamentos === 'Pedidos' ? 'Novo pedido' : 'Novo orçamento'}</Button></div>
    <Table headers={['Descrição','Responsável','Data','Status','Total','Ações']}>{quotes.map(quote => <tr key={quote.id}><td>{quote.description}</td><td>{quote.responsible}</td><td>{displayDate(quote.date)}</td><td><Badge tone={quote.status === 'aprovado' ? 'success' : quote.status === 'reprovado' ? 'danger' : 'warning'}>{quote.status}</Badge></td><td><strong>{money(quoteTotal(quote.items))}</strong></td><td>{quote.status === 'em aberto' && <div className="row-actions"><Button variant="ghost" aria-label={`Aprovar ${quote.description}`} title="Aprovar" onClick={() => update(quote.id,'aprovado')}><Check size={16} /></Button><Button variant="ghost" aria-label={`Reprovar ${quote.description}`} title="Reprovar" onClick={() => update(quote.id,'reprovado')}><X size={16} /></Button></div>}</td></tr>)}</Table>
    {open && <QuoteForm client={client} onClose={() => setOpen(false)} onSave={quote => { setQuotes(previous => [quote,...previous]); setOpen(false); }} />}
  </section>;
}