import { createFileRoute } from '@tanstack/react-router';
import { ShieldCheck } from 'lucide-react';
import { useProfile } from '@/hooks/useVertical';
import { Badge } from '@/components/ui/custom/Badge';
export const Route = createFileRoute('/plataforma')({
 head: () => ({ meta: [{ title: 'Plataforma | Nexo Business' }, { name: 'description', content: 'Área de plataforma do perfil de demonstração Nexo Business.' }, { property: 'og:title', content: 'Plataforma | Nexo Business' }, { property: 'og:description', content: 'Área de plataforma do perfil de demonstração Nexo Business.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }),
 component: Platform,
});
function Platform() {
 const { role } = useProfile();
 return <main className="page"><div className="page-heading"><div><div className="heading-eyebrow">Plataforma</div><h1>{role === 'superadmin' ? 'Plataforma' : 'Acesso restrito'}</h1></div><ShieldCheck size={25} /></div>{role === 'superadmin' ? <Badge tone="success">Superadmin · Demonstração</Badge> : <p>Disponível para o perfil Superadmin.</p>}</main>;
}