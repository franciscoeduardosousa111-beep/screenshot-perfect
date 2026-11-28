import { createFileRoute } from '@tanstack/react-router';
import { Placeholder } from '@/components/Placeholder';
export const Route = createFileRoute('/ajustes')({ head: () => ({ meta: [{ title: 'Ajustes | Nexo Business' }, { name: 'description', content: 'Preferências do seu negócio.' }, { property: 'og:title', content: 'Ajustes | Nexo Business' }, { property: 'og:description', content: 'Preferências do seu negócio.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Page });
function Page() { return <Placeholder title="Ajustes" />; }
