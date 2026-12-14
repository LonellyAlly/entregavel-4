import { useEffect, useState } from 'react'
import Card from './components/Card.jsx'
import Cronometro from './components/Cronometro.jsx'
import Filtro from './components/Filtro.jsx'
import Footer from './components/Footer.jsx'
import Formulario from './components/Formulario.jsx'
import Header from './components/Header.jsx'
import Lista from './components/Lista.jsx'

export default function App() {
  const [tarefas, setTarefas] = useState([])
  // Estado elevado: Filtro altera e Lista depende dele
  const [filtro, setFiltro] = useState('todas')

  const pendentes = tarefas.filter((t) => !t.concluida).length
  const resumo = `${pendentes} ${pendentes === 1 ? 'tarefa pendente' : 'tarefas pendentes'}`

  useEffect(() => {
    document.title = resumo
  }, [resumo])

  const visiveis = tarefas.filter((t) => {
    if (filtro === 'pendentes') return !t.concluida
    if (filtro === 'concluídas') return t.concluida
    return true
  })

  function adicionar(texto) {
    setTarefas((atual) => [...atual, { id: crypto.randomUUID(), texto, concluida: false }])
  }

  function alternar(id) {
    setTarefas((atual) => atual.map((t) => (t.id === id ? { ...t, concluida: !t.concluida } : t)))
  }

  function remover(id) {
    setTarefas((atual) => atual.filter((t) => t.id !== id))
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-slate-900">
      <Header titulo="Gerenciador de Tarefas" />

      <main className="mx-auto w-full max-w-xl flex-1 space-y-4 p-4">
        <Cronometro />
        <Card titulo="Adicionar">
          <Formulario onAdicionar={adicionar} />
        </Card>
        <Card titulo="Tarefas" descricao={resumo}>
          <Filtro filtro={filtro} onMudar={setFiltro} />
          <Lista tarefas={visiveis} onAlternar={alternar} onRemover={remover} />
        </Card>
      </main>

      <Footer texto="Feito por Guilherme Pinho Belém" />
    </div>
  )
}
