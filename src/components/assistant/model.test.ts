import { describe, it, expect } from 'vitest';
import { sampleReplies, initialRobot } from '@/mocks/robo';
import { exampleReply, buildPrompt, catalogLabel } from './model';
describe('Simulador e configuração', () => {
 it('possui cinco respostas de exemplo', () => expect(sampleReplies).toHaveLength(5));
 it('agendar deixa a conversa PRONTO', () => expect(exampleReply('Quero agendar').temperature).toBe('PRONTO'));
 it('valor deixa a conversa QUENTE', () => expect(exampleReply('Qual o valor?').temperature).toBe('QUENTE'));
 it('pedido por humano indica transferência', () => expect(exampleReply('Quero falar com humano').action).toBe('Transferir para a equipe'));
 it('urgência encaminha para profissional', () => expect(exampleReply('É uma urgência').action).toBe('Encaminhar para profissional'));
 it('saudação inicia FRIO', () => expect(exampleReply('Olá').temperature).toBe('FRIO'));
 it('usa cardápio para restaurante', () => expect(catalogLabel('restaurante')).toBe('Cardápio'));
 it('usa produtos para loja', () => expect(catalogLabel('loja')).toBe('Produtos'));
 it('usa serviços para odontologia', () => expect(catalogLabel('odontologia')).toBe('Serviços'));
 it('prompt usa a configuração fornecida', () => { expect(buildPrompt({ ...initialRobot, scheduling: false, name: 'Lia' }, 'Produtos', 'clientes')).toContain('Agendar e remarcar: Não'); expect(buildPrompt({ ...initialRobot, name: 'Lia' }, 'Produtos', 'clientes')).toContain('Nome: Lia'); });
});