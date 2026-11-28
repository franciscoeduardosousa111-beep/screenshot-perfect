export type RobotConfig = { name: string; tone: string; anytime: boolean; scheduling: boolean; registration: boolean; escalation: boolean; knowledge: Record<string, string> };
export const initialRobot: RobotConfig = { name: 'Nina', tone: 'Acolhedor', anytime: true, scheduling: true, registration: true, escalation: true, knowledge: {
 business: 'Clínica Horizonte. Atendimento cuidadoso, com equipe especializada.',
 catalog: 'Avaliação completa, acompanhamento e pacote completo de quatro etapas.',
 prices: 'Avaliação: R$ 180,00. Acompanhamento: R$ 240,00. Pacote: R$ 980,00.',
 hours: 'Segunda a sexta, das 08h às 18h. Sábado, das 08h às 12h.',
 faq: 'Aceitamos Pix e cartões. É possível remarcar com antecedência.',
 urgency: 'Em urgências, encaminhar para um profissional. Não oferecer diagnóstico.',
} };
export const initialObjections = [
 { id: 'caro', title: 'Está caro', response: 'Entendo sua preocupação. Podemos revisar as opções e encontrar a melhor condição para você.' },
 { id: 'pensar', title: 'Vou pensar', response: 'Claro, tome o tempo que precisar. Posso esclarecer alguma dúvida sobre a proposta?' },
 { id: 'socio', title: 'Vou falar com meu sócio', response: 'Posso organizar um resumo para vocês analisarem juntos. Qual ponto é mais importante para a decisão?' },
 { id: 'pesquisar', title: 'Vou pesquisar', response: 'É importante comparar. Considere o que está incluído e o acompanhamento oferecido em cada proposta.' },
];
export type SampleReply = { keywords: string[]; text: string; temperature: 'FRIO' | 'MORNO' | 'QUENTE' | 'PRONTO'; intent: string; action: string };
export const sampleReplies: SampleReply[] = [
 { keywords: ['agendar','marcar','horario'], text: 'Temos horários de exemplo amanhã às 09h e às 14h. Qual você prefere?', temperature: 'PRONTO', intent: 'Agendamento', action: 'Confirmar preferência de horário' },
 { keywords: ['preco','valor','caro'], text: 'A avaliação de exemplo custa R$ 180,00. Posso apresentar as opções de atendimento?', temperature: 'QUENTE', intent: 'Consultar preço', action: 'Apresentar opções' },
 { keywords: ['humano','pessoa','atendente'], text: 'Entendido. Um atendente humano poderá continuar a conversa nesta demonstração.', temperature: 'MORNO', intent: 'Atendimento humano', action: 'Transferir para a equipe' },
 { keywords: ['urgencia','dor','emergencia'], text: 'Para situações de urgência, procure um profissional qualificado. Não posso avaliar sintomas.', temperature: 'QUENTE', intent: 'Urgência', action: 'Encaminhar para profissional' },
 { keywords: ['servico','produto','cardapio','ola','oi'], text: 'Olá! Posso apresentar as opções do negócio e esclarecer suas dúvidas.', temperature: 'FRIO', intent: 'Conhecer o negócio', action: 'Identificar necessidade' },
];