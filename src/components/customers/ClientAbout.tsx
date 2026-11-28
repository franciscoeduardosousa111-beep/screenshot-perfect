import { Link } from '@tanstack/react-router';
import { Pencil, CalendarDays, ArrowUpRight, PawPrint, MessageSquare } from 'lucide-react';
import { appointments } from '@/mocks/data';
import { initialMessages, type ClientRecord } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Card } from '@/components/ui/custom/Card';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { displayDate } from './model';

export function ClientAbout({ client, onEdit }: { client: ClientRecord; onEdit: () => void }) {
  const { t } = useVertical();
  const bookings = appointments.filter(item => item.client === client.name);
  return <div className="client-about">
    <div className="client-main">
      <Card><div className="section-heading"><h2>Dados pessoais</h2><Button variant="ghost" onClick={onEdit}><Pencil size={14} />Editar</Button></div>
        <dl className="personal-data">{[['Nome', client.name], ['Código', client.code], ['Idade', client.age ? `${client.age} anos` : 'Não informada'], ['Documento', client.document || 'Não informado'], ['Celular', client.phone], ['E-mail', client.email || 'Não informado'], ['Como chegou', client.source], ['Tabela de preço', client.priceTable]].map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </Card>
      {client.pets?.length ? <Card><div className="section-heading"><h2>Animais do tutor</h2><PawPrint size={18} /></div>{client.pets.map(pet => <div className="pet-row" key={pet.name}><span className="pet-icon"><PawPrint size={20} /></span><div><strong>{pet.name}</strong><p>{pet.species} · {pet.breed}</p></div><span>{pet.age} · {pet.weight}</span></div>)}</Card> : null}
      <Card><div className="section-heading"><h2>{t('agendamentos')}</h2><CalendarDays size={18} /></div>
        {bookings.length ? bookings.map(item => <div className="booking-row" key={item.id}><div className="booking-date"><CalendarDays size={20} /><strong>{displayDate(item.date)}<small>{item.time}</small></strong></div><div><strong>{item.professional}</strong><p>{item.note || t('agendamento')}</p></div><Badge tone={item.status}>{item.status}</Badge><Link to="/agenda" className="button button-ghost">Ver na agenda<ArrowUpRight size={14} /></Link></div>) : <EmptyState title={`Nenhum ${t('agendamento').toLowerCase()} encontrado`} description="Os horários vinculados a este cadastro aparecerão aqui." />}
      </Card>
    </div>
    <section className="message-history"><div className="section-heading"><h2>Histórico de mensagens</h2><MessageSquare size={18} /></div><div className="chat-messages">{initialMessages.map(message => <div key={message.id} className={`chat-bubble ${message.sender === 'Cliente' ? 'incoming' : 'outgoing'}`}><Badge tone={message.sender === 'Robô' ? 'info' : message.sender === 'Humano' ? 'brand' : 'muted'}>{message.sender}</Badge><p>{message.text}</p><small>{message.time}</small></div>)}</div></section>
  </div>;
}