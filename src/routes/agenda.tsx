import { createFileRoute } from '@tanstack/react-router';
import { Agenda } from '@/components/agenda/Agenda';
export const Route = createFileRoute('/agenda')({ head: () => ({ meta: [{ title: 'Agenda | Nexo Business' }, { name: 'description', content: 'Organize seus horários, recursos e encomendas.' }, { property: 'og:title', content: 'Agenda | Nexo Business' }, { property: 'og:description', content: 'Sua rotina de atendimento, organizada.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Agenda });
