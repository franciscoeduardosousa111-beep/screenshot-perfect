import { useState } from 'react';
import { initialClients } from '@/mocks/clientsData';
import { initialConversations, type Conversation } from '@/mocks/conversas';
import { EmptyState } from '@/components/ui/custom/EmptyState';
import { Modal } from '@/components/ui/custom/Modal';
import { Button } from '@/components/ui/custom/Button';
import { ConversationList } from './ConversationList';
import { ConversationChat } from './ConversationChat';
import { QuickProfile } from './QuickProfile';
import { changeMode, sendReply } from './model';
export function Inbox() {
 const [conversations, setConversations] = useState(initialConversations); const [selected, setSelected] = useState<number | null>(null);
 const [pane, setPane] = useState('list'); const [search, setSearch] = useState(''); const [channel, setChannel] = useState('Todos os canais'); const [mode, setMode] = useState('Todos os modos'); const [closing, setClosing] = useState(false);
 const conversation = conversations.find(item => item.id === selected); const client = initialClients.find(item => item.id === conversation?.clientId);
 const visible = conversations.filter(item => (channel === 'Todos os canais' || item.channel === channel) && (mode === 'Todos os modos' || item.mode === mode) && initialClients.find(client => client.id === item.clientId)?.name.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')));
 function update(next: Conversation) { setConversations(previous => previous.map(item => item.id === next.id ? next : item)); }
 return <main className="page inbox-page"><div className="page-heading"><div><div className="heading-eyebrow">Relacionamento em cada conversa</div><h1>Mensagens</h1></div></div><div className={`inbox-layout pane-${pane}`}><aside className="inbox-list-pane"><ConversationList conversations={visible} selected={selected} onSelect={id => { setSelected(id); setPane('chat'); }} search={search} onSearch={setSearch} channel={channel} onChannel={setChannel} mode={mode} onMode={setMode} /></aside><section className="inbox-chat-pane">{conversation && client ? <ConversationChat key={conversation.id} conversation={conversation} name={client.name} onBack={() => setPane('list')} onDetails={() => setPane('profile')} onSend={text => update(sendReply(conversation, text, new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })))} /> : <EmptyState title="Selecione uma conversa" description="Nenhuma conversa selecionada." />}</section><aside className="inbox-profile-pane">{conversation && client ? <QuickProfile client={client} conversation={conversation} onBack={() => setPane('chat')} onNote={note => update({ ...conversation, note })} onMode={mode => update(changeMode(conversation, mode))} onClose={() => setClosing(true)} /> : <EmptyState title="Ficha rápida" description="Nenhum contato selecionado." />}</aside></div>{closing && conversation && <Modal title="Encerrar conversa" onClose={() => setClosing(false)}><p>Encerrar a conversa com {client?.name}?</p><div className="form-actions"><Button onClick={() => setClosing(false)}>Cancelar</Button><Button variant="danger" onClick={() => { update(changeMode(conversation, 'Encerrada')); setClosing(false); }}>Confirmar encerramento</Button></div></Modal>}</main>;
}