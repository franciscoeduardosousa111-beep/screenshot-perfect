import { createFileRoute } from '@tanstack/react-router';
import { ClientDetail } from '@/components/customers/ClientDetail';
export const Route = createFileRoute('/clientes/$id')({
  head: () => ({ meta: [
    { title: 'Ficha | Nexo Business' },
    { name: 'description', content: 'Dados pessoais, histórico de atendimento e débitos do cliente no Nexo Business.' },
    { property: 'og:title', content: 'Ficha | Nexo Business' },
    { property: 'og:description', content: 'Dados pessoais, histórico de atendimento e débitos do cliente no Nexo Business.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Page,
});
function Page() { const { id } = Route.useParams(); return <ClientDetail id={id} />; }