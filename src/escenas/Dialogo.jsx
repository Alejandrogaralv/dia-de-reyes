import { useEffect, useState } from 'react'
import { Xana } from '../dibujos.jsx'
import { NOMBRES } from '../guion.js'
import * as sonido from '../sonido.js'

const quieto = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Dialogo({ lineas, opciones, rey, xana, onHabla, onOpcion, onFin }) {
  const [i, setI] = useState(0)
  const [n, setN] = useState(0)
  const linea = lineas[i]
  const quien = linea.quien === 'rey' ? rey : linea.quien
  const texto = typeof linea.texto === 'string' ? linea.texto : linea.texto[rey]
  const completo = n >= texto.length
  const ultima = i === lineas.length - 1
  const eligiendo = completo && ultima && opciones

  useEffect(() => { onHabla?.(quien) }, [quien])
  useEffect(() => {
    if (quieto()) return setN(texto.length)
    const t = setInterval(() => setN((v) => (v >= texto.length ? (clearInterval(t), v) : v + 1)), 24)
    return () => clearInterval(t)
  }, [i, texto])

  const seguir = () => {
    if (eligiendo) return
    if (!completo) return setN(texto.length)
    sonido.toque()
    if (!ultima) { setI(i + 1); setN(0) } else onFin?.()
  }

  return (
    <div className="dialogo">
      {xana && <Xana className={xana} />}
      {eligiendo && (
        <div className="opciones">
          {opciones.map((o) => (
            <button key={o.texto} className="boton" onClick={() => { sonido.toque(); onOpcion(o) }}>
              {o.texto}{o.detalle && <small>{o.detalle}</small>}
            </button>
          ))}
        </div>
      )}
      <button className={`bocadillo ${quien ? '' : 'narrador'}`} onClick={seguir} disabled={!!eligiendo}>
        {quien && <b className={`nombre ${quien}`}>{NOMBRES[quien]}</b>}
        <span className="solo-lector" aria-live="polite">{texto}</span>
        <span aria-hidden="true">{texto.slice(0, n)}<i className="oculto">{texto.slice(n)}</i></span>
        {completo && !eligiendo && <span className="sigue" aria-hidden="true" />}
      </button>
    </div>
  )
}
