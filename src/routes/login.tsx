import { useState } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Brand } from '@/components/AppShell';
import { Input } from '@/components/ui/custom/Input';
import { Button } from '@/components/ui/custom/Button';
import { Modal } from '@/components/ui/custom/Modal';
export const Route = createFileRoute('/login')({ head: () => ({ meta: [{ title: 'Entrar | Nexo Business' }, { name: 'description', content: 'Acesse a demonstração do Nexo Business.' }, { property: 'og:title', content: 'Entrar | Nexo Business' }, { property: 'og:description', content: 'Seu negócio em um só lugar.' }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }), component: Login });
function Login() {
 const navigate = useNavigate(); const [forgot, setForgot] = useState(false); const [sent, setSent] = useState(false);
 return <main className="login-page"><div className="login-content"><Brand /><h1>Bom ter você por aqui.</h1><p>Entre e acompanhe o próximo capítulo do seu negócio.</p><form className="login-form" onSubmit={e => {e.preventDefault(); void navigate({to:'/'});}}><label>E-mail<Input type="email" placeholder="voce@empresa.com.br" aria-label="E-mail" /></label><label>Senha<Input type="password" placeholder="Sua senha" aria-label="Senha" /></label><Button variant="ghost" type="button" onClick={() => setForgot(true)}>Esqueci minha senha</Button><Button variant="primary" type="submit">Entrar<ArrowRight size={16} /></Button></form><div className="login-footer">Nexo Business · Dados de exemplo</div></div>{forgot && <Modal title="Recuperar senha" onClose={() => {setForgot(false);setSent(false);}}>{sent ? <p>Esta demonstração não envia e-mails. Você pode voltar e entrar sem uma conta real.</p> : <form onSubmit={e => {e.preventDefault();setSent(true);}}><label>E-mail<Input type="email" required placeholder="voce@empresa.com.br" /></label><div className="form-actions"><Button variant="primary" type="submit">Continuar</Button></div></form>}</Modal>}</main>;
}
