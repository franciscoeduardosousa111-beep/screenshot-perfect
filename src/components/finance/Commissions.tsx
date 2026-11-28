import { useVertical } from '@/hooks/useVertical';
import { money } from '@/config/verticals';
import { commissions } from '@/mocks/financeiro';
import { Table } from '@/components/ui/custom/Table';
import { addMoney, commissionValue } from './model';
export function Commissions() {
 const { t } = useVertical();
 return <><div className="section-heading"><h2>Comissões por {t('profissionais').toLocaleLowerCase('pt-BR')}</h2></div><Table headers={[t('profissionais'), 'Regra', 'Base', 'Valor']}>{commissions.map(item => <tr key={item.name}><td>{item.name}</td><td className="cell-muted">{item.rate * 100}% sobre serviços</td><td>{money(item.base)}</td><td>{money(commissionValue(item.base, item.rate))}</td></tr>)}<tr className="finance-total"><td>Total</td><td>—</td><td>{money(addMoney(commissions.map(item => item.base)))}</td><td>{money(addMoney(commissions.map(item => commissionValue(item.base, item.rate))))}</td></tr></Table></>;
}