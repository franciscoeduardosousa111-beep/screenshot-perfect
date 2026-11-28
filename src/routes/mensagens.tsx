import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/mensagens')({ head: () => ({ meta: [{ title: 'Mensagens | Nexo Business' }, { name: 'description', content: 'Central de conversas do seu negócio.' }, { property: 'og:title', content: 'Mensagens | Nexo Business' }, { property: 'og:description', content: 'Central de conversas do seu negócio.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="Mensagens" />; }
