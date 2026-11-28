import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Card } from './Card';
export function StatCard({ label, value, note, icon, tone }: { label: string; value: string; note: string; icon: ReactNode; tone: string }) { return <Card className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon tone-${tone}`}>{icon}</span></div><strong>{value}</strong><div className="stat-bottom"><span>{note}</span><ArrowUpRight size={16} /></div></Card>; }
