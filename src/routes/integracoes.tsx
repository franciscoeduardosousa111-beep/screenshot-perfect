import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/integracoes')({ head: () => ({ meta: [{ title: 'Canais e integrações | Nexo Business' }, { name: 'description', content: 'Conecte seus canais de atendimento.' }, { property: 'og:title', content: 'Canais e integrações | Nexo Business' }, { property: 'og:description', content: 'Conecte seus canais de atendimento.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="Canais e integrações" />; }
