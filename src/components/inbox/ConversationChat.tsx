import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, UserRound, Send } from 'lucide-react';
import type { Conversation, ConversationMessage } from '@/mocks/conversas';
import { Badge } from '@/components/ui/custom/Badge';
import { Input } from '@/components/ui/custom/Input';
import { Button } from '@/components/ui/custom/Button';
export function MessageBubble({ message }: { message: ConversationMessage }) {
 return <div className={`bubble ${message.from === 'cliente' ? 'incoming' : 'outgoing'}`}><Badge tone={message.from === 'robo' ? 'info' : message.from === 'humano' ? 'brand' : 'muted'}>{message.from === 'robo' ? 'Robô' : message.from === 'humano' ? 'Humano' : 'Cliente'}</Badge><p>{message.text}</p><small>{message.time}</small></div>;
}
export function ConversationChat({ conversation, name, onBack, onDetails, onSend }: { conversation: Conversation; name: string; onBack: () => void; onDetails: () => void; onSend: (text: string) => void }) {
 const [text, setText] = useState(''); const bottom = useRef<HTMLDivElement>(null);
 useEffect(() => { bottom.current?.scrollIntoView({ block: 'nearest' }); }, [conversation.messages.length]);
 return <><header className="inbox-chat-heading"><Button className="inbox-mobile" variant="ghost" onClick={onBack}><ArrowLeft size={16} />Voltar</Button><strong>{name}</strong><Button variant="ghost" className="inbox-mobile" aria-label="Abrir ficha rápida" onClick={onDetails}><UserRound size={18} /></Button></header><div className="inbox-messages">{conversation.messages.map(message => <MessageBubble key={message.id} message={message} />)}<div ref={bottom} /></div><div className="inbox-composer">{conversation.mode !== 'Humano' && <p>{conversation.mode === 'Robô' ? 'O robô está respondendo' : 'Conversa encerrada'}</p>}<form onSubmit={e => { e.preventDefault(); if (conversation.mode !== 'Humano' || !text.trim()) return; onSend(text); setText(''); }}><Input aria-label="Resposta" placeholder="Escrever resposta..." value={text} disabled={conversation.mode !== 'Humano'} onChange={e => setText(e.target.value)} /><Button variant="primary" type="submit" disabled={conversation.mode !== 'Humano' || !text.trim()}><Send size={16} />Enviar</Button></form></div></>;
}