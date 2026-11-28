import { createFileRoute } from '@tanstack/react-router';
import { Finance } from '@/components/finance/Finance';
export const Route = createFileRoute('/financeiro')({ head: () => ({ meta: [{ title: 'Financeiro | Nexo Business' }, { name: 'description', content: 'Visão financeira do seu negócio.' }, { property: 'og:title', content: 'Financeiro | Nexo Business' }, { property: 'og:description', content: 'Visão financeira do seu negócio.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Finance />; }
