import { useState } from 'react';
import { MessageCircle, CalendarClock, XCircle, Check, UserX } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import type { Appointment, Status } from '@/mocks/data';
import { Modal } from '@/components/ui/custom/Modal';
import { Badge } from '@/components/ui/custom/Badge';
import { Button } from '@/components/ui/custom/Button';
export function AppointmentDetails({ item, onClose, onEdit, onStatus }: { item: Appointment; onClose: () => void; onEdit: () => void; onStatus: (status: Status) => void }) {
 const { t, config } = useVertical(); const [preview, setPreview] = useState(false);
 const template = 'Olá, {nome}! Confirmamos sua presença com {profissional} em {data}, às {hora}. Podemos contar com você?';
 const message = template.replace('{nome}', item.client).replace('{profissional}', item.professional).replace('{data}', item.date.split('-').reverse().join('/')).replace('{hora}', item.time);
 return <><Modal side title={`Detalhes da ${t('agendamento').toLowerCase()}`} onClose={onClose}><Badge tone={item.status}>{item.status}</Badge><h1 className="mt-5">{item.client}</h1><dl className="detail-list"><div><dt>{t('profissional')}</dt><dd>{item.professional}</dd></div><div><dt>{config.timed ? 'Data e horário' : 'Data de retirada'}</dt><dd>{item.date.split('-').reverse().join('/')}{config.timed ? ` às ${item.time}` : ''}</dd></div>{config.timed && <div><dt>Duração</dt><dd>{item.duration} minutos</dd></div>}<div><dt>Observação</dt><dd>{item.note || 'Nenhuma observação.'}</dd></div></dl><div className="drawer-actions"><Button variant="primary" onClick={() => setPreview(true)}><MessageCircle size={16} />Enviar confirmação pelo WhatsApp</Button><Button onClick={onEdit}><CalendarClock size={16} />Remarcar</Button><Button variant="danger" onClick={() => onStatus('cancelada')}><XCircle size={16} />Cancelar</Button><Button onClick={() => onStatus('atendida')}><Check size={16} />Marcar como atendida</Button><Button onClick={() => onStatus('falta')}><UserX size={16} />Marcar como falta</Button></div></Modal>{preview && <Modal title="Prévia da confirmação" onClose={() => setPreview(false)}><div className="message-preview">{message}</div><div className="form-actions"><Button onClick={() => setPreview(false)}>Fechar prévia</Button></div></Modal>}</>;
}
