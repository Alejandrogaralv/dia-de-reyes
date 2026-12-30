import { useEffect, useMemo, useState } from 'react'
import { NOMBRES } from '../guion.js'
import { regalo } from '../regalo.js'
import * as sonido from '../sonido.js'

const AVISOS = ['Toca para abrirlo', 'Un poco más', 'Venga, con ganas']

export function Caja({ onAbrir }) {
  const [n, setN] = useState(0)
  const tocar = () => {
    if (n >= 3) return
    sonido.golpe(n); setN(n + 1)
    if (n === 2) setTimeout(onAbrir, 650)
  }
  return (
    <div className="mesa centro">
      <button className={`caja g${n}`} onClick={tocar} aria-label="Abrir el regalo">
        <svg key={n} viewBox="0 0 240 260">
          <g stroke="#101416" strokeWidth="6" strokeLinejoin="round">
            <path d="M30 116h180v130H30z" fill="#c9382f" /><path d="M104 116h32v130h-32z" fill="#f2b632" />
            <g className="tapa">
              <path d="M18 76h204v42H18z" fill="#a82a23" /><path d="M104 76h32v42h-32z" fill="#f2b632" />
              <path d="M120 74C60 70 48 20 78 16c26-2 38 32 42 58zM120 74c60-4 72-54 42-58-26-2-38 32-42 58z" fill="#f2b632" />
            </g>
          </g>
        </svg>
      </button>
      <p className="grande" aria-live="polite">{AVISOS[Math.min(n, 2)]}</p>
    </div>
  )
}

export function Vale({ rey, disenos, onReiniciar }) {
  const papelitos = useMemo(() => Array.from({ length: 46 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    background: ['#c9382f', '#f2b632', '#2f8f7f', '#f4ead2'][i % 4],
    animationDelay: `${Math.random() * 1.6}s`,
    animationDuration: `${2.6 + Math.random() * 2}s`,
  })), [])
  useEffect(() => { sonido.fanfarria() }, [])
  return (
    <div className="mesa centro final">
      <div className="confeti" aria-hidden="true">{papelitos.map((s, i) => <i key={i} style={s} />)}</div>
      <article className="vale">
        <h1>{regalo.tituloVale}</h1>
        <p className="para">para {regalo.para}</p>
        <div className="disenos-vale">{disenos.map((d, i) => <img key={d} src={d} alt={`Diseño ${i + 1}`} />)}</div>
        <p className="texto">{regalo.textoVale}</p>
        <p className="firma">De parte de {regalo.departe}<br />y de {NOMBRES[rey]}, que ha puesto la máquina</p>
        <p className="pequena">{regalo.letraPequena}</p>
      </article>
      <p className="comentario">Felices Reyes. Hazle una captura, que vale como tique.</p>
      <button className="enlace" onClick={onReiniciar}>Volver a jugar</button>
    </div>
  )
}
