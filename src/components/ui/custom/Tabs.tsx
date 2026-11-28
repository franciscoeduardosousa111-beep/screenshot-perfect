import { Button } from './Button';
export function Tabs({ items, value, onChange }: { items: string[]; value: string; onChange: (value: string) => void }) { return <div className="tabs">{items.map(item => <Button variant="ghost" key={item} className={item === value ? 'tab active' : 'tab'} onClick={() => onChange(item)}>{item}</Button>)}</div>; }
