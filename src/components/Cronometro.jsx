import { useEffect, useState } from 'react'

// Componente separado: só ele é renderizado de novo a cada segundo
export default function Cronometro() {
  const [segundos, setSegundos] = useState(0)

  useEffect(() => {
    const inicio = Date.now()
    const intervalo = setInterval(() => {
      setSegundos(Math.floor((Date.now() - inicio) / 1000))
    }, 1000)

    return () => clearInterval(intervalo) // cleanup
  }, [])

  const minutos = String(Math.floor(segundos / 60)).padStart(2, '0')
  const resto = String(segundos % 60).padStart(2, '0')

  return (
    <p className="text-center text-slate-600">
      Tempo com a página aberta: <strong className="tabular-nums">{minutos}:{resto}</strong>
    </p>
  )
}
