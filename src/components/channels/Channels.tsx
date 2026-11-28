import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { Tabs } from '@/components/ui/custom/Tabs';
import { Card } from '@/components/ui/custom/Card';
import { SiteChannel } from './SiteChannel';
import { Webhooks } from './Webhooks';
export function Channels() {
 const [tab, setTab] = useState('Site'); const [notice, setNotice] = useState('');
 useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3000); return () => window.clearTimeout(timer); }, [notice]);
 return <main className="page channels-page"><div className="page-heading"><div><div className="heading-eyebrow">Seu negócio, conectado</div><h1>Canais e integrações</h1></div></div><Tabs items={['Site','Webhooks','WhatsApp']} value={tab} onChange={setTab} /><section hidden={tab !== 'Site'}><SiteChannel onNotify={setNotice} /></section><section hidden={tab !== 'Webhooks'}><Webhooks /></section>{tab === 'WhatsApp' && <Card className="whatsapp-soon" aria-disabled="true"><MessageSquare size={32} /><h2>WhatsApp</h2><p>Em breve</p></Card>}<div role="status" aria-live="polite" className={notice ? 'finance-notice' : 'sr-only'}>{notice}</div></main>;
}