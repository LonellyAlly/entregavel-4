import { useState } from 'react'
import Button from './Button.jsx'
import Input from './Input.jsx'

// O texto digitado é usado só aqui, então o estado continua local
export default function Formulario({ onAdicionar }) {
  const [texto, setTexto] = useState('')
  const [erro, setErro] = useState('')

  function handleSubmit(evento) {
    evento.preventDefault()
    if (!texto.trim()) {
      setErro('Digite uma tarefa.')
      return
    }
    onAdicionar(texto.trim())
    setTexto('')
    setErro('')
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <Input
        label="Nova tarefa"
        value={texto}
        erro={erro}
        onChange={(e) => {
          setTexto(e.target.value)
          setErro('')
        }}
      />
      <Button type="submit">Adicionar</Button>
    </form>
  )
}
