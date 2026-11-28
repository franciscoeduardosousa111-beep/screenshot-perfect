import { sampleReplies, type RobotConfig } from '@/mocks/robo';
export const catalogLabel = (key: string) => key === 'restaurante' || key === 'padaria' ? 'Cardápio' : key === 'loja' ? 'Produtos' : 'Serviços';
export function exampleReply(text: string) {
 const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
 const found = sampleReplies.find(reply => reply.keywords.some(keyword => normalized.split(/\W+/).includes(keyword)));
 const fallback = sampleReplies.at(-1);
 if (!fallback) throw new Error('Resposta de exemplo ausente');
 return found ?? fallback;
}
export function buildPrompt(config: RobotConfig, catalog: string, clients: string) {
 return [`Nome: ${config.name}`, `Tom de voz: ${config.tone}`, `Responder a qualquer hora: ${config.anytime ? 'Sim' : 'Não'}`, `Agendar e remarcar: ${config.scheduling ? 'Sim' : 'Não'}`, `Cadastrar ${clients}: ${config.registration ? 'Sim; pedir nome, celular e documento' : 'Não'}`, `Escalar para humano quando pedido ou quando não souber: ${config.escalation ? 'Sim' : 'Não'}`, ...Object.entries(config.knowledge).map(([key, value]) => `${({ business: 'Negócio', catalog, prices: 'Preços', hours: 'Horários', faq: 'Perguntas frequentes', urgency: 'Regras de urgência' } as Record<string, string>)[key] ?? key}: ${value}`)].join('\n\n');
}