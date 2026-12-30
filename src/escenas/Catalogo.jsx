import { useRef, useState } from 'react'
import { Lamina } from '../dibujos.jsx'
import { catalogo, NOMBRES } from '../guion.js'
import * as sonido from '../sonido.js'

export default function Catalogo({ rey, onFin }) {
  const [i, setI] = useState(0)
  const [dx, setDx] = useState(0)
  const [estado, setEstado] = useState('quieta') // quieta | arrastrando | fuera
  const [rina, setRina] = useState(null)
  const inicio = useRef(0)
  const carta = catalogo[i]

  const descartar = () => {
    if (estado === 'fuera') return
    sonido.toque()
    setEstado('fuera'); setDx(-520); setRina(null)
    setTimeout(() => {
      if (i === catalogo.length - 1) return onFin()
      setI(i + 1); setDx(0); setEstado('quieta')
    }, 260)
  }
  const quedarse = () => {
    if (estado === 'fuera') return
    sonido.no(); setRina(carta.no); setDx(0); setEstado('quieta')
  }
  const soltar = () => {
    if (estado !== 'arrastrando') return
    if (dx < -80) descartar()
    else if (dx > 80) quedarse()
    else { setDx(0); setEstado('quieta') }
  }

  return (
    <div className="mesa">
      <header><h2>Catálogo de la casa</h2><p>{i + 1} de {catalogo.length}</p></header>
      <div className="mazo">
        {i < catalogo.length - 1 && <div className="lamina debajo" />}
        <article key={i} className={`lamina ${estado}`}
          style={{ transform: `translateX(${dx}px) rotate(${dx / 22 - 1.5}deg)` }}
          onPointerDown={(e) => { if (estado === 'fuera') return; e.currentTarget.setPointerCapture(e.pointerId); inicio.current = e.clientX; setEstado('arrastrando') }}
          onPointerMove={(e) => estado === 'arrastrando' && setDx(e.clientX - inicio.current)}
          onPointerUp={soltar} onPointerCancel={soltar}>
          <div className="dibujo"><Lamina dibujo={carta.dibujo} /></div>
          <h3>{carta.titulo}</h3>
          <p>{carta.texto}</p>
          {dx < -40 && <span className="sello fuera">Ni hablar</span>}
          {dx > 40 && <span className="sello dentro">Me lo hago</span>}
        </article>
      </div>
      <p className="comentario" aria-live="polite">
        {rina ? <><b className={`nombre ${rey}`}>{NOMBRES[rey]}</b> {rina}</> : 'Desliza la lámina o usa los botones.'}
      </p>
      <div className="fila">
        <button className="boton" onClick={descartar}>Ni hablar</button>
        <button className="boton claro" onClick={quedarse}>Me lo hago</button>
      </div>
    </div>
  )
}
