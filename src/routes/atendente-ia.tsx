import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/atendente-ia')({ head: () => ({ meta: [{ title: 'Atendente IA | Nexo Business' }, { name: 'description', content: 'Atendimento inteligente para seu negócio.' }, { property: 'og:title', content: 'Atendente IA | Nexo Business' }, { property: 'og:description', content: 'Atendimento inteligente para seu negócio.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="Atendente IA" />; }
