import type { Conversation } from '@/mocks/conversas';
export function sendReply(conversation: Conversation, text: string, time: string): Conversation {
 if (conversation.mode !== 'Humano' || !text.trim()) return conversation;
 return { ...conversation, time, messages: [...conversation.messages, { id: Math.max(0, ...conversation.messages.map(message => message.id)) + 1, from: 'humano', text: text.trim(), time }] };
}
export function changeMode(conversation: Conversation, mode: Conversation['mode']): Conversation {
 return conversation.mode === 'Encerrada' ? conversation : { ...conversation, mode };
}