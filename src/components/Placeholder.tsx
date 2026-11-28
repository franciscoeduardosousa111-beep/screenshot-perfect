import { useVertical } from '@/hooks/useVertical';
export function Placeholder({ title }: { title: string }) { const { t } = useVertical(); return <main className="page"><h1>{title === 'clientes' ? t('clientes') : title}</h1></main>; }
