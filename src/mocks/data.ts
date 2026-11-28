export const clients = ['Mariana Oliveira', 'Lucas Ferreira', 'Ana Beatriz Santos', 'Pedro Almeida', 'Juliana Costa', 'Rafael Martins', 'Camila Rodrigues', 'Bruno Silva'];
export const professionals = ['Todos os profissionais', 'Dra. Helena Costa', 'Dr. Ricardo Mendes', 'Dra. Sofia Almeida'];
export type Status = 'agendada' | 'confirmada' | 'cancelada' | 'reagendada' | 'atendida' | 'falta';
export const statuses: Status[] = ['agendada', 'confirmada', 'cancelada', 'reagendada', 'atendida', 'falta'];
export type Appointment = { id: number; client: string; professional: string; date: string; time: string; duration: number; status: Status; note: string };
export const appointments: Appointment[] = [
 { id: 1, client: 'Mariana Oliveira', professional: 'Dra. Helena Costa', date: '2026-11-23', time: '09:00', duration: 60, status: 'confirmada', note: 'Primeiro atendimento' },
 { id: 2, client: 'Lucas Ferreira', professional: 'Dr. Ricardo Mendes', date: '2026-11-24', time: '10:00', duration: 60, status: 'agendada', note: 'Retorno' },
 { id: 3, client: 'Ana Beatriz Santos', professional: 'Dra. Helena Costa', date: '2026-11-25', time: '09:00', duration: 90, status: 'atendida', note: 'Acompanhamento mensal' },
 { id: 4, client: 'Pedro Almeida', professional: 'Dra. Sofia Almeida', date: '2026-11-26', time: '11:00', duration: 60, status: 'reagendada', note: 'Reagendado a pedido' },
 { id: 5, client: 'Juliana Costa', professional: 'Dra. Helena Costa', date: '2026-11-27', time: '09:00', duration: 60, status: 'confirmada', note: '' },
 { id: 6, client: 'Rafael Martins', professional: 'Dr. Ricardo Mendes', date: '2026-11-28', time: '10:00', duration: 60, status: 'agendada', note: '' },
 { id: 7, client: 'Camila Rodrigues', professional: 'Dra. Sofia Almeida', date: '2026-11-23', time: '14:00', duration: 60, status: 'cancelada', note: 'Indisponibilidade' },
 { id: 8, client: 'Bruno Silva', professional: 'Dra. Helena Costa', date: '2026-11-25', time: '15:00', duration: 60, status: 'falta', note: '' },
];
export const daily = Array.from({ length: 15 }, (_, i) => ({ name: String(i * 2 + 1).padStart(2, '0'), receitas: [1300, 1800, 1500, 2700, 2100, 3300, 2800, 3900, 3100, 4700, 3900, 5400, 4300, 5700, 5100][i] ?? 0, despesas: [800, 900, 700, 1300, 900, 1200, 1100, 1700, 1300, 1800, 1500, 2300, 1700, 2200, 1900][i] ?? 0 }));
export const monthly = ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov'].map((name, i) => ({ name, receitas: 22000 + i * 3100, despesas: 13000 + i * 1700, aprovadas: 22 + i * 4, abertas: 10 + i, reprovadas: 7 - i, atual: 280 + i * 22, anterior: 240 + i * 13 }));
export const opportunities = [{ name: 'Aprovadas', value: 68 }, { name: 'Em aberto', value: 24 }, { name: 'Reprovadas', value: 8 }];
export const transactions = [{ name: 'Equipe', value: 45 }, { name: 'Estrutura', value: 25 }, { name: 'Materiais', value: 20 }, { name: 'Outros', value: 10 }];
