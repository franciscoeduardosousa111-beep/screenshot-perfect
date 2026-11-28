import { createContext, useContext, useState, type ReactNode } from 'react';
import { initialClients, type ClientRecord } from '@/mocks/clientsData';

const Context = createContext<{ clients: ClientRecord[]; save: (client: ClientRecord) => void } | null>(null);
export function CustomersProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState(initialClients);
  function save(client: ClientRecord) {
    setClients(previous => [client, ...previous.filter(item => item.id !== client.id)]);
  }
  return <Context.Provider value={{ clients, save }}>{children}</Context.Provider>;
}
export function useCustomers() {
  const context = useContext(Context);
  if (!context) throw new Error('CustomersProvider ausente');
  return context;
}