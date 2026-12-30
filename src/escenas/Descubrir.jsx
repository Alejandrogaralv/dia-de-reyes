import { useState } from 'react'
import { disenos } from '../disenos.js'
import { descubrir } from '../guion.js'
import * as sonido from '../sonido.js'

// Las láminas están boca abajo: se tocan para darles la vuelta.
export default function Descubrir({ onFin }) {
  const [vistas, setVistas] = useState([])
  const todas = vistas.length === disenos.length
  const girar = (i) => {
    if (vistas.includes(i)) return
    sonido.campanilla()
    setVistas([...vistas, i])
  }
  return (
    <div className="mesa">
      <header><h2>{descubrir.titulo}</h2><p aria-live="polite">{todas ? descubrir.vistas : descubrir.ayuda}</p></header>
      <div className="propios">
        {disenos.map((d, i) => vistas.includes(i)
          ? <div key={d} className="lamina propia vuelta"><img src={d} alt={`Diseño ${i + 1}`} draggable="false" /></div>
          : (
            <button key={i} className="lamina propia reverso" aria-label={`Dar la vuelta a la lámina ${i + 1}`} onClick={() => girar(i)}>
              <svg viewBox="0 0 100 80" aria-hidden="true"><path d="M14 68L6 20l24 18L50 8l20 30 24-18-8 48z" /></svg>
            </button>
          ))}
      </div>
      <button className="boton" disabled={!todas} onClick={() => { sonido.toque(); onFin() }}>
        {todas ? descubrir.seguir : descubrir.espera}
      </button>
    </div>
  )
}
