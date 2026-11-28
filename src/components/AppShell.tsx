import { useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { Activity, LayoutDashboard, Users, CalendarDays, TrendingUp, MessageSquare, Wallet, Bot, Plug, Settings, CircleHelp, PanelLeftClose, PanelLeftOpen, ChevronRight, ChevronDown, Bell, Menu, LogOut, Sparkles, ShieldCheck } from 'lucide-react';
import { useVertical, useProfile } from '@/hooks/useVertical';
import { verticals, type VerticalKey, type Module } from '@/config/verticals';
import { Button } from './ui/custom/Button';
import { Badge } from './ui/custom/Badge';
import { Select } from './ui/custom/Select';
import { Modal } from './ui/custom/Modal';
const items = [
 { to: '/', label: 'Indicadores', icon: LayoutDashboard, group: 'Início' },
 { to: '/clientes', label: 'clientes', icon: Users, group: 'Relacionamento', module: 'clientes' },
 { to: '/agenda', label: 'agenda', icon: CalendarDays, module: 'agenda' },
 { to: '/vendas', label: 'Vendas', icon: TrendingUp, module: 'vendas' },
 { to: '/mensagens', label: 'Mensagens', icon: MessageSquare, module: 'mensagens' },
 { to: '/financeiro', label: 'Financeiro', icon: Wallet, group: 'Gestão', module: 'financeiro' },
 { to: '/atendente-ia', label: 'Atendente IA', icon: Bot, group: 'Inteligência Artificial', module: 'ia' },
 { to: '/integracoes', label: 'Canais e integrações', icon: Plug, group: 'Configurações' },
 { to: '/ajustes', label: 'Ajustes', icon: Settings },
 { to: '/plataforma', label: 'Plataforma', icon: ShieldCheck, group: 'Plataforma' },
] as const;
export function Brand() { return <div className="brand"><span className="brand-mark"><Activity size={25} strokeWidth={2.5} /></span><span className="brand-name">nexo<small>business</small></span></div>; }
export function AppShell({ children }: { children: ReactNode }) {
 const { pathname } = useLocation(); const { key, setKey, config, t } = useVertical();
 const { role, setRole } = useProfile();
 const [collapsed, setCollapsed] = useState(false); const [mobile, setMobile] = useState(false); const [user, setUser] = useState(false); const [notifications, setNotifications] = useState(false);
 if (pathname === '/login') return <>{children}</>;
 const label = (value: string) => value === 'clientes' ? t('clientes') : value === 'agenda' ? t('agenda') : value;
 const isActive = (to: string) => to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);
 const current = items.find(item => isActive(item.to)); const title = pathname.startsWith('/clientes/') ? `Ficha de ${t('cliente')}` : current ? label(current.label) : 'Ajuda';
 return <div className={`app ${collapsed ? 'collapsed' : ''}`}>
  {mobile && <div className="sidebar-backdrop" onClick={() => setMobile(false)} />}
  <aside className={`sidebar ${mobile ? 'open' : ''}`}><Brand /><nav>{items.filter(item => (item.to !== '/plataforma' || role === 'superadmin') && (!('module' in item) || config.modules.includes(item.module as Module))).map(item => <div key={item.to}>{'group' in item && <div className="nav-group">{item.group}</div>}<Link to={item.to} className={`nav-link ${isActive(item.to) ? 'active' : ''}`} title={label(item.label)} onClick={() => setMobile(false)}><item.icon size={18} strokeWidth={1.7} /><span>{label(item.label)}</span>{item.to === '/mensagens' && <span className="nav-count">4</span>}{item.to === '/atendente-ia' && <span className="nav-count">IA</span>}</Link></div>)}</nav><div className="sidebar-bottom"><Link to="/ajuda" className={`nav-link ${pathname === '/ajuda' ? 'active' : ''}`} onClick={() => setMobile(false)}><CircleHelp size={18} /><span>Central de ajuda</span></Link><Button variant="ghost" className="w-full" title={collapsed ? 'Expandir menu' : 'Recolher menu'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}<span className="collapse-label">Recolher menu</span></Button><div className="plan-info"><span>Plano Profissional</span><Sparkles size={13} /></div></div></aside>
  <div className="app-body"><header className="topbar"><Button variant="ghost" className="mobile-menu" aria-label="Abrir menu" onClick={() => setMobile(true)}><Menu size={20} /></Button><div className="breadcrumb"><span>Visão geral</span><ChevronRight size={12} /><strong>{title}</strong></div><div className="top-actions"><Select className="company-select" aria-label="Empresa"><option>Clínica Horizonte</option><option>Unidade Centro</option></Select><div className="vertical-select"><span>Demonstração</span><Select aria-label="Demonstração: vertical" value={key} onChange={e => setKey(e.target.value as VerticalKey)}>{Object.entries(verticals).map(([id, v]) => <option key={id} value={id}>{v.name}</option>)}</Select></div><Badge tone="warning"><span className="legend-dot" />Dados de exemplo</Badge><Button variant="ghost" className="notification-button" aria-label="Notificações" onClick={() => setNotifications(true)}><Bell size={18} /></Button><div className="user-menu"><Button variant="ghost" aria-label="Menu do usuário" onClick={() => setUser(!user)} className="px-1"><span className="avatar">FS</span><ChevronDown size={12} /></Button>{user && <div className="dropdown"><p>Francisco Sousa</p><label>Perfil (demonstração)<Select aria-label="Perfil (demonstração)" value={role} onChange={e => setRole(e.target.value === 'superadmin' ? 'superadmin' : 'admin')}><option value="admin">Administrador da empresa</option><option value="superadmin">Superadmin</option></Select></label><Link to="/ajustes" onClick={() => setUser(false)}><Button variant="ghost"><Settings size={15} />Minha conta</Button></Link><Link to="/login" onClick={() => setUser(false)}><Button variant="ghost"><LogOut size={15} />Sair</Button></Link></div>}</div></div></header>{children}</div>
  {notifications && <Modal title="Notificações" onClose={() => setNotifications(false)}><p>Você está em dia. Nenhuma nova notificação.</p></Modal>}
 </div>;
}
