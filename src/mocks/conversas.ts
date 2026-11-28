import { initialClients } from './clientsData';
export type ConversationMessage = { id: number; from: 'robo' | 'humano' | 'cliente'; text: string; time: string };
export type Conversation = { id: number; clientId: number; channel: 'Site' | 'WhatsApp' | 'Simulador'; mode: 'Robô' | 'Humano' | 'Encerrada'; time: string; note: string; messages: ConversationMessage[] };
const questions = ['Gostaria de marcar uma avaliação.', 'Vocês atendem aos sábados?', 'Quero falar com uma pessoa.', 'Qual o valor do pacote completo?', 'Preciso remarcar meu horário.', 'Obrigada pelo atendimento.'];
const replies = ['Temos horários disponíveis amanhã. Qual período você prefere?', 'Nossa equipe atende de segunda a sábado.', 'Olá, sou Francisco. Como posso ajudar?', 'O pacote completo inclui quatro etapas de atendimento.', 'Vou verificar os horários disponíveis para você.', 'Estamos à disposição. Até breve!'];
export const initialConversations: Conversation[] = initialClients.map((client, index) => ({
 id: client.id, clientId: client.id, channel: index % 3 === 0 ? 'Site' : index % 3 === 1 ? 'WhatsApp' : 'Simulador',
 mode: index === 5 ? 'Encerrada' : index === 2 || index === 4 ? 'Humano' : 'Robô', time: `14:${String(40 - index * 5).padStart(2, '0')}`,
 note: index === 2 ? 'Prefere atendimento no período da manhã.' : '',
 messages: [{ id: 1, from: 'cliente', text: questions[index] ?? '', time: '14:20' }, { id: 2, from: index === 2 || index === 4 ? 'humano' : 'robo', text: replies[index] ?? '', time: '14:21' }],
}));