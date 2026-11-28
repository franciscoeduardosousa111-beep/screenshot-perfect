import { FileSearch } from 'lucide-react';
export function EmptyState({ title = 'Nenhum resultado encontrado', description = 'Não há registros para o período selecionado.' }: { title?: string; description?: string }) { return <div className="empty-state"><FileSearch size={34} /><h3>{title}</h3><p>{description}</p></div>; }
