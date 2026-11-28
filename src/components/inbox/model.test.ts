import { describe, expect, it } from 'vitest';
import { initialConversations } from '@/mocks/conversas';
import { changeMode, sendReply } from './model';
const first = initialConversations[0];
if (!first) throw new Error('Conversa ausente');
describe('Conversas de demonstração', () => {
 it('possui 6 conversas', () => expect(initialConversations).toHaveLength(6));
 it('não permite resposta no modo Robô', () => expect(sendReply({ ...first, mode: 'Robô' }, 'Olá', '15:00').messages).toHaveLength(first.messages.length));
 it('permite resposta apenas no modo Humano', () => { const result = sendReply({ ...first, mode: 'Humano' }, 'Olá', '15:00'); expect(result.messages.at(-1)).toMatchObject({ from: 'humano', text: 'Olá' }); expect(result.messages).toHaveLength(first.messages.length + 1); });
 it('não permite resposta em conversa encerrada', () => expect(sendReply({ ...first, mode: 'Encerrada' }, 'Olá', '15:00').messages).toHaveLength(first.messages.length));
 it('assumir conversa muda modo para Humano', () => expect(changeMode(first, 'Humano').mode).toBe('Humano'));
 it('devolver muda modo para Robô', () => expect(changeMode({ ...first, mode: 'Humano' }, 'Robô').mode).toBe('Robô'));
 it('encerrar bloqueia novas mudanças de modo', () => expect(changeMode(changeMode(first, 'Encerrada'), 'Humano').mode).toBe('Encerrada'));
});