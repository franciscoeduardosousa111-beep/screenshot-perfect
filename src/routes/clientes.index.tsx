import { createFileRoute } from '@tanstack/react-router';
import { CustomersList } from '@/components/customers/CustomersList';
export const Route = createFileRoute('/clientes/')({
  head: () => ({ meta: [
    { title: 'Clientes | Nexo Business' },
    { name: 'description', content: 'Cadastros, contatos e relacionamento com seus clientes no Nexo Business.' },
    { property: 'og:title', content: 'Clientes | Nexo Business' },
    { property: 'og:description', content: 'Cadastros, contatos e relacionamento com seus clientes no Nexo Business.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: CustomersList,
});