import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { initialEntries, initialCash, type Cash } from '@/mocks/financeiro';
import { Tabs } from '@/components/ui/custom/Tabs';
import { CashFlow } from './CashFlow';
import { CashClosing } from './CashClosing';
import { Transactions } from './Transactions';
import { Commissions } from './Commissions';
export function Finance() {
 const [tab, setTab] = useState('Fluxo de caixa'); const [entries, setEntries] = useState(initialEntries); const [cashes, setCashes] = useState(initialCash);
 const [notice, setNotice] = useState('');
 useEffect(() => { if (!notice) return; const timer = window.setTimeout(() => setNotice(''), 3000); return () => window.clearTimeout(timer); }, [notice]);
 function saveCash(cash: Cash) { setCashes(previous => previous.some(item => item.id === cash.id) ? previous.map(item => item.id === cash.id ? cash : item) : [...previous, cash]); }
 return <main className="page finance-page"><div className="page-heading"><div><div className="heading-eyebrow">Cada centavo no seu lugar</div><h1>Financeiro</h1></div></div><Tabs items={['Fluxo de caixa', 'Fechamento de caixa', 'Transações', 'Comissões']} value={tab} onChange={setTab} />
  <section hidden={tab !== 'Fluxo de caixa'}><CashFlow entries={entries} onSave={entry => setEntries(previous => [...previous, entry])} onNotify={setNotice} /></section>
  <section hidden={tab !== 'Fechamento de caixa'}><CashClosing cashes={cashes} onSave={saveCash} onNotify={setNotice} /></section>
  {tab === 'Transações' && <Transactions entries={entries} />}{tab === 'Comissões' && <Commissions />}
  <div role="status" aria-live="polite" className={notice ? 'finance-notice' : 'sr-only'}>{notice && <CheckCircle2 size={17} />}{notice}</div>
 </main>;
}