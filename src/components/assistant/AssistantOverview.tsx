import { Moon, UserPlus, UserRoundCheck } from 'lucide-react';
import { useVertical } from '@/hooks/useVertical';
import { StatCard } from '@/components/ui/custom/StatCard';
import { MessageBubble } from '@/components/inbox/ConversationChat';
import { initialConversations } from '@/mocks/conversas';
export function AssistantOverview() {
 const { t } = useVertical();
 return <><div className="stats-grid finance-stats"><StatCard label="Agendamentos fora do horário comercial" value="28" note="Neste mês" icon={<Moon size={18} />} tone="info" /><StatCard label={`Novos ${t('clientes').toLocaleLowerCase('pt-BR')} cadastrados`} value="16" note="Neste mês" icon={<UserPlus size={18} />} tone="success" /><StatCard label="Conversas assumidas por humano" value="9" note="Neste mês" icon={<UserRoundCheck size={18} />} tone="brand" /></div><section className="assistant-preview"><div className="section-heading"><h2>Prévia de conversa</h2><span className="cell-muted">Mariana Oliveira · Site</span></div><div className="chat-messages">{initialConversations[0]?.messages.map(message => <MessageBubble key={message.id} message={message} />)}</div></section></>;
}