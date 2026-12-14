import Button from './Button.jsx'

const opcoes = ['todas', 'pendentes', 'concluídas']

// Não tem estado próprio: recebe o filtro atual e avisa o pai quando ele muda
export default function Filtro({ filtro, onMudar }) {
  return (
    <div className="flex flex-wrap gap-2">
      {opcoes.map((opcao) => (
        <Button
          key={opcao}
          variant={filtro === opcao ? 'primary' : 'secondary'}
          aria-pressed={filtro === opcao}
          onClick={() => onMudar(opcao)}
          className="capitalize"
        >
          {opcao}
        </Button>
      ))}
    </div>
  )
}
