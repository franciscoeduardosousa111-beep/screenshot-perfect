import { useState } from 'react';
import { leadSources, type ClientRecord } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Button } from '@/components/ui/custom/Button';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Modal } from '@/components/ui/custom/Modal';
import { validateClient } from './model';

export function ClientForm({ initial, onClose, onSave }: { initial?: ClientRecord; onClose: () => void; onSave: (client: ClientRecord) => void }) {
  const { t } = useVertical();
  const [name, setName] = useState(initial?.name ?? '');
  const [phone, setPhone] = useState(initial?.phone ?? '');
  const [document, setDocument] = useState(initial?.document ?? '');
  const [source, setSource] = useState(initial?.source ?? leadSources[0] ?? '');
  const [errors, setErrors] = useState({ name: '', phone: '' });
  return <Modal title={`${initial ? 'Editar' : 'Novo cadastro de'} ${t('cliente').toLowerCase()}`} onClose={onClose}>
    <form noValidate onSubmit={event => {
      event.preventDefault();
      const nextErrors = validateClient(name, phone); setErrors(nextErrors);
      if (nextErrors.name || nextErrors.phone) return;
      const id = initial?.id ?? Date.now();
      onSave({ ...(initial ?? { id, code: `CL-${id.toString().slice(-6)}`, age: 0, email: '', priceTable: 'Tabela Particular', tags: ['Novo'], nextAppointment: '' }), name: name.trim(), phone: phone.trim(), document: document.trim(), source });
    }}>
      <div className="form-grid">
        <label className="full">Nome *<Input aria-label="Nome" autoFocus value={name} onChange={event => setName(event.target.value)} required aria-invalid={Boolean(errors.name)} aria-describedby="name-error" placeholder="Nome completo" />{errors.name && <span className="field-error" id="name-error" role="alert">{errors.name}</span>}</label>
        <label>Celular *<Input aria-label="Celular" type="tel" value={phone} onChange={event => setPhone(event.target.value)} required aria-invalid={Boolean(errors.phone)} aria-describedby="phone-error" placeholder="(11) 99999-9999" />{errors.phone && <span className="field-error" id="phone-error" role="alert">{errors.phone}</span>}</label>
        <label>Documento<Input value={document} onChange={event => setDocument(event.target.value)} placeholder="CPF ou CNPJ" /></label>
        <label className="full">Como chegou<Select value={source} onChange={event => setSource(event.target.value)}>{leadSources.map(item => <option key={item}>{item}</option>)}</Select></label>
      </div>
      <div className="form-actions"><Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary">Salvar</Button></div>
    </form>
  </Modal>;
}