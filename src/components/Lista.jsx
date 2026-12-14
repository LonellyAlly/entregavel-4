import clsx from 'clsx'
import Button from './Button.jsx'

export default function Lista({ tarefas, onAlternar, onRemover }) {
  if (tarefas.length === 0) {
    return <p className="text-slate-600">Nenhuma tarefa para mostrar.</p>
  }

  return (
    <ul className="divide-y divide-slate-200">
      {tarefas.map((tarefa) => (
        <li key={tarefa.id} className="flex items-center justify-between gap-3 py-2">
          <label className="flex min-w-0 items-center gap-2">
            <input type="checkbox" checked={tarefa.concluida} onChange={() => onAlternar(tarefa.id)} />
            <span className={clsx('break-words', tarefa.concluida && 'text-slate-400 line-through')}>
              {tarefa.texto}
            </span>
          </label>
          <Button variant="danger" onClick={() => onRemover(tarefa.id)} aria-label={`Remover ${tarefa.texto}`}>
            Remover
          </Button>
        </li>
      ))}
    </ul>
  )
}
