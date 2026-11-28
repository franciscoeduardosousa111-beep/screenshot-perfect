import { createContext, useContext, useState, type ReactNode } from 'react';
import { verticals, type VerticalKey, type Labels } from '@/config/verticals';
export type ProfileRole = 'admin' | 'superadmin';
const Context = createContext<{ key: VerticalKey; setKey: (key: VerticalKey) => void; role: ProfileRole; setRole: (role: ProfileRole) => void } | null>(null);
export function VerticalProvider({ children }: { children: ReactNode }) {
  const [key, setKey] = useState<VerticalKey>('odontologia');
  const [role, setRole] = useState<ProfileRole>('admin');
  return <Context.Provider value={{ key, setKey, role, setRole }}>{children}</Context.Provider>;
}
export function useVertical() {
  const context = useContext(Context);
  if (!context) throw new Error('VerticalProvider ausente');
  const config = verticals[context.key];
  return { ...context, config, t: (label: keyof Labels) => config.labels[label] };
}
export function useProfile() {
  const context = useContext(Context);
  if (!context) throw new Error('VerticalProvider ausente');
  return { role: context.role, setRole: context.setRole };
}
