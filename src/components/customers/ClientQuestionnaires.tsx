import { useState } from 'react';
import { Plus, PenLine } from 'lucide-react';
import { initialQuestionnaires, type QuestionnaireRecord } from '@/mocks/clientsData';
import { useVertical } from '@/hooks/useVertical';
import { Button } from '@/components/ui/custom/Button';
import { Badge } from '@/components/ui/custom/Badge';
import { Input } from '@/components/ui/custom/Input';
import { Select } from '@/components/ui/custom/Select';
import { Table } from '@/components/ui/custom/Table';
import { Modal } from '@/components/ui/custom/Modal';
import { answeredCount } from '@/lib/nexo-rules';
import { displayDate } from './model';

const textQuestions = ['Qual é o motivo do atendimento?', 'Quais cuidados ou tratamentos já realizou?', 'Há alguma informação importante para o profissional?'];
const choiceQuestions = ['Possui alguma alergia?', 'Faz uso de medicamentos?', 'Já realizou este tipo de atendimento?'];
type RecordWithAnswers = QuestionnaireRecord & { answers?: string[] };
function QuestionnaireForm({ onClose, onSave }: { onClose: () => void; onSave: (record: RecordWithAnswers) => void }) {
  const { config } = useVertical();
  const [template,setTemplate] = useState(initialQuestionnaires[0]?.template ?? ''); const [date,setDate] = useState('2026-11-28'); const [filledBy,setFilledBy] = useState<'profissional' | 'cliente'>('profissional');
  const [answers,setAnswers] = useState<string[]>(Array.from({length:6},() => '')); const [signature,setSignature] = useState(false); const [emitted,setEmitted] = useState(false);
  const update = (index: number, value: string) => setAnswers(previous => previous.map((answer,i) => i === index ? value.slice(0,300) : answer));
  return <><Modal wide title={`Novo ${config.tabLabels.questionario.toLowerCase()}`} onClose={onClose}><form onSubmit={event => { event.preventDefault(); onSave({ id:Date.now(),template,date,filledBy,signed:false,answered:answeredCount(answers),total:6,answers }); }}>
    <div className="form-grid"><label className="full">Modelo<Select value={template} onChange={event => setTemplate(event.target.value)}>{initialQuestionnaires.map(item => <option key={item.id}>{item.template}</option>)}</Select></label><label>Data<Input required type="date" value={date} onChange={event => setDate(event.target.value)} /></label><label>Preenchimento<Select value={filledBy} onChange={event => setFilledBy(event.target.value === 'cliente' ? 'cliente' : 'profissional')}><option value="profissional">Pelo profissional</option><option value="cliente">Pelo cliente</option></Select></label></div>
    <div className="question-counter" role="status">6 perguntas | {answeredCount(answers)} respostas</div>
    <div className="question-list">{textQuestions.map((question,index) => <label key={question}>{question}<textarea className="input" maxLength={300} rows={3} value={answers[index] ?? ''} onChange={event => update(index,event.target.value)} /><small>{answers[index]?.length ?? 0}/300 caracteres</small></label>)}
    {choiceQuestions.map((question,index) => <fieldset key={question}><legend>{question}</legend><div className="answer-options">{['Sim','Não','Não sei'].map(answer => <label key={answer}><input type="radio" name={`question-${index}`} checked={answers[index+3] === answer} onChange={() => update(index+3,answer)} />{answer}</label>)}</div></fieldset>)}</div>
    <div className="form-actions"><Button type="button" onClick={() => { setEmitted(true); setSignature(true); }}><PenLine size={15} />{emitted ? 'Ver assinatura' : 'Emitir assinatura'}</Button><Button type="button" variant="ghost" onClick={onClose}>Cancelar</Button><Button type="submit" variant="primary">Salvar</Button></div>
  </form></Modal>{signature && <Modal title="Assinatura — link de exemplo" onClose={() => setSignature(false)}><div className="signature-square" aria-hidden="true" /><div className="signature-link"><a href="#assinatura-exemplo" onClick={event => event.preventDefault()}>nexo.exemplo/assinatura/{template.toLowerCase().replaceAll(' ','-')}</a></div><Badge tone="warning">Pendente</Badge></Modal>}</>;
}
export function ClientQuestionnaires() {
  const { config } = useVertical(); const [records,setRecords] = useState<RecordWithAnswers[]>(initialQuestionnaires); const [open,setOpen] = useState(false); const [detail,setDetail] = useState<RecordWithAnswers | null>(null);
  return <section><div className="section-heading"><h2>{config.tabLabels.questionario}</h2><Button variant="primary" onClick={() => setOpen(true)}><Plus size={16} />Novo</Button></div>
    <Table headers={['Modelo','Data','Preenchimento','Status','Respostas','Ações']}>{records.map(record => <tr key={record.id}><td>{record.template}</td><td>{displayDate(record.date)}</td><td>{record.filledBy === 'profissional' ? 'Pelo profissional' : 'Pelo cliente'}</td><td><Badge tone={record.signed ? 'success' : 'warning'}>{record.signed ? 'Assinado' : 'Pendente'}</Badge></td><td>{record.answered} de {record.total}</td><td>{record.answers && <Button variant="ghost" onClick={() => setDetail(record)}>Ver respostas</Button>}</td></tr>)}</Table>
    {open && <QuestionnaireForm onClose={() => setOpen(false)} onSave={record => { setRecords(previous => [record,...previous]); setOpen(false); }} />}
    {detail && <Modal title={detail.template} onClose={() => setDetail(null)}><dl className="detail-list">{[...textQuestions,...choiceQuestions].map((question,index) => <div key={question}><dt>{question}</dt><dd>{detail.answers?.[index] || 'Não respondida'}</dd></div>)}</dl></Modal>}
  </section>;
}