import { useState } from 'react'
import { SalonG } from '../dibujos.jsx'
import { nota, salon } from '../guion.js'
import * as sonido from '../sonido.js'

const PISTAS = Object.keys(salon.pistas)

export default function Salon({ onFin }) {
  const [vistas, setVistas] = useState([])
  const [texto, setTexto] = useState(salon.inicio)
  const [leyendo, setLeyendo] = useState(false)
  const hayNota = vistas.length === PISTAS.length

  const mirar = (cual) => {
    if (cual === 'zapato') {
      if (hayNota) { sonido.campanilla(); setLeyendo(true) } else { sonido.toque(); setTexto(salon.zapatoVacio) }
      return
    }
    const ahora = vistas.includes(cual) ? vistas : [...vistas, cual]
    setVistas(ahora)
    const completa = ahora.length === PISTAS.length && !hayNota
    if (completa) sonido.campanilla(); else sonido.toque()
    setTexto(salon.pistas[cual] + (completa ? ' ' + salon.aparece : ''))
  }

  return (
    <div className="salon">
      <div className="habitacion"><SalonG vistas={vistas} hayNota={hayNota} nombres={salon.nombres} onMirar={mirar} /></div>
      {!leyendo && <div className="dialogo"><p className="bocadillo narrador" aria-live="polite">{texto}</p></div>}
      {leyendo && (
        <div className="velo">
          <article className="carta">
            <h2>{nota.saludo}</h2>
            {nota.parrafos.map((p) => <p key={p}>{p}</p>)}
            <p className="firma-carta">{nota.firma}</p>
            <p className="posdata">{nota.posdata}</p>
          </article>
          <button className="boton" autoFocus onClick={() => { sonido.toque(); onFin() }}>{nota.boton}</button>
        </div>
      )}
    </div>
  )
}
