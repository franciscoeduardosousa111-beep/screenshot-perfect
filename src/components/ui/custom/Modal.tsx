import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';
export function Modal({ title, onClose, children, side = false, wide = false }: { title: string; onClose: () => void; children: ReactNode; side?: boolean; wide?: boolean }) {
 const ref = useRef<HTMLElement>(null); const close = useRef(onClose);
 useEffect(() => { close.current = onClose; }, [onClose]);
 useEffect(() => {
  const previousFocus = document.activeElement; const previous = document.body.style.overflow; document.body.style.overflow = 'hidden';
  const focusables = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('button:not(:disabled),a[href],input,select,textarea,[tabindex="0"]') ?? []).filter(element => element.getClientRects().length > 0);
  (ref.current?.querySelector<HTMLElement>('[autofocus]') ?? focusables()[0])?.focus();
  const handler = (event: KeyboardEvent) => {
   const dialogs = document.querySelectorAll('[role="dialog"]'); if (dialogs.item(dialogs.length - 1) !== ref.current) return;
   if (event.key === 'Escape') { event.preventDefault(); close.current(); }
   if (event.key === 'Tab') { const elements = focusables(); const first = elements[0]; const last = elements.at(-1); if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); } else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); } }
  };
  document.addEventListener('keydown',handler); return () => { document.removeEventListener('keydown',handler); document.body.style.overflow = previous; if (previousFocus instanceof HTMLElement) previousFocus.focus(); };
 }, []);
 return <div className={`overlay ${side ? 'overlay-side' : ''}`} onClick={onClose}><section ref={ref} role="dialog" aria-modal="true" aria-label={title} className={side ? 'drawer' : `modal ${wide ? 'modal-wide' : ''}`} onClick={event => event.stopPropagation()}><header><h2>{title}</h2><Button variant="ghost" aria-label="Fechar" onClick={onClose}><X size={20} /></Button></header>{children}</section></div>;
}
