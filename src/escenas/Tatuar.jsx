import { useEffect, useRef, useState } from 'react'
import { Maquina } from '../dibujos.jsx'
import { animos, instruccionTatuar, NOMBRES } from '../guion.js'
import * as sonido from '../sonido.js'

const CELDAS = 44
const RADIO = 0.062 // respecto al ancho de la lámina

// Busca dónde hay dibujo comparando con el color del borde, para no obligar a rellenar el fondo.
function zonasConTinta(img, cols, filas) {
  const s = 4
  const c = document.createElement('canvas')
  c.width = cols * s; c.height = filas * s
  const g = c.getContext('2d', { willReadFrequently: true })
  g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height)
  g.drawImage(img, 0, 0, c.width, c.height)
  const d = g.getImageData(0, 0, c.width, c.height).data
  const luz = (x, y) => { const i = (y * c.width + x) * 4; return (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10 }
  const borde = []
  for (let x = 0; x < c.width; x++) borde.push(luz(x, 0), luz(x, c.height - 1))
  for (let y = 0; y < c.height; y++) borde.push(luz(0, y), luz(c.width - 1, y))
  const fondo = borde.sort((a, b) => a - b)[borde.length >> 1]
  const tinta = new Set()
  for (let f = 0; f < filas; f++) for (let k = 0; k < cols; k++) {
    let max = 0
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) max = Math.max(max, Math.abs(luz(k * s + x, f * s + y) - fondo))
    if (max > 55) tinta.add(f * cols + k)
  }
  const parte = tinta.size / (cols * filas)
  if (parte < 0.02 || parte > 0.85) for (let i = 0; i < cols * filas; i++) tinta.add(i)
  return tinta
}

export default function Tatuar({ diseno, numero, total, rey, onFin }) {
  const hueco = useRef(null)
  const lienzo = useRef(null)
  const maquina = useRef(null)
  const j = useRef(null)
  const [tam, setTam] = useState(null)
  const [avance, setAvance] = useState(0)
  const [ayuda, setAyuda] = useState(false)
  const [hecho, setHecho] = useState(false)

  useEffect(() => {
    let vivo = true
    const img = new Image()
    img.onload = () => {
      if (!vivo) return
      const { clientWidth, clientHeight } = hueco.current
      const e = Math.min(clientWidth / img.naturalWidth, clientHeight / img.naturalHeight)
      const w = Math.round(img.naturalWidth * e), h = Math.round(img.naturalHeight * e)
      const dpr = Math.min(2, devicePixelRatio || 1)
      const cv = lienzo.current
      cv.width = w * dpr; cv.height = h * dpr
      const mascara = document.createElement('canvas')
      mascara.width = cv.width; mascara.height = cv.height
      const cols = CELDAS, filas = Math.max(1, Math.round((CELDAS * h) / w))
      const tinta = zonasConTinta(img, cols, filas)
      j.current = { img, w, h, dpr, mascara, cols, filas, falta: tinta, total: tinta.size, ultimo: null }
      setTam({ w, h })
    }
    img.src = diseno
    const t = setTimeout(() => setAyuda(true), 15000)
    return () => { vivo = false; clearTimeout(t); sonido.zumbar(false) }
  }, [diseno])

  const pintar = () => {
    const { img, mascara } = j.current
    const cv = lienzo.current, g = cv.getContext('2d')
    g.globalCompositeOperation = 'source-over'
    g.clearRect(0, 0, cv.width, cv.height)
    g.drawImage(mascara, 0, 0)
    g.globalCompositeOperation = 'source-in'
    g.drawImage(img, 0, 0, cv.width, cv.height)
  }

  const terminar = () => {
    sonido.zumbar(false)
    const m = j.current.mascara
    m.getContext('2d').fillRect(0, 0, m.width, m.height)
    pintar()
    sonido.fanfarria()
    setAvance(1); setHecho(true)
  }

  const trazo = (e) => {
    const s = j.current
    const r = lienzo.current.getBoundingClientRect()
    const p = { x: e.clientX - r.left, y: e.clientY - r.top }
    const a = s.ultimo || p
    const radio = s.w * RADIO
    const g = s.mascara.getContext('2d')
    g.lineCap = 'round'; g.lineWidth = radio * 2 * s.dpr
    g.beginPath(); g.moveTo(a.x * s.dpr, a.y * s.dpr); g.lineTo(p.x * s.dpr + 0.01, p.y * s.dpr); g.stroke()
    const pasos = Math.max(1, Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / (radio / 2)))
    const lado = s.w / s.cols, alto = s.h / s.filas, alc = Math.ceil(radio / lado)
    for (let i = 0; i <= pasos; i++) {
      const x = a.x + ((p.x - a.x) * i) / pasos, y = a.y + ((p.y - a.y) * i) / pasos
      const cx = Math.floor(x / lado), cy = Math.floor(y / alto)
      for (let f = cy - alc; f <= cy + alc; f++) for (let k = cx - alc; k <= cx + alc; k++) {
        if (k < 0 || f < 0 || k >= s.cols || f >= s.filas) continue
        if (Math.hypot((k + 0.5) * lado - x, (f + 0.5) * alto - y) <= radio) s.falta.delete(f * s.cols + k)
      }
    }
    s.ultimo = p
    maquina.current.style.transform = `translate(${p.x}px, ${p.y}px)`
    pintar()
    const v = 1 - s.falta.size / s.total
    if (v >= 0.88) terminar()
    else setAvance(v)
  }

  const bajar = (e) => {
    if (!j.current || hecho) return
    e.currentTarget.setPointerCapture(e.pointerId)
    j.current.ultimo = null
    j.current.activo = true
    maquina.current.classList.add('activa')
    sonido.zumbar(true)
    trazo(e)
  }
  const subir = () => {
    if (j.current) j.current.activo = false
    maquina.current?.classList.remove('activa')
    sonido.zumbar(false)
  }

  const pct = Math.min(100, Math.round((avance / 0.88) * 100))
  const frase = avance === 0 ? instruccionTatuar : animos.find((a) => avance <= a.hasta).texto

  return (
    <div className="mesa tatuar">
      <header>
        <h2>{hecho ? 'Obra maestra' : `Diseño ${numero} de ${total}`}</h2>
        <div className="tinta" role="progressbar" aria-label="Tinta" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <i style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
      </header>
      <div className="hueco" ref={hueco}>
        <div className={`piel ${hecho ? 'hecha' : ''}`} style={tam ? { width: tam.w, height: tam.h } : { opacity: 0 }}>
          <img src={diseno} alt="Plantilla del tatuaje" draggable="false" />
          <canvas ref={lienzo} onPointerDown={bajar} onPointerMove={(e) => j.current?.activo && !hecho && trazo(e)} onPointerUp={subir} onPointerCancel={subir} />
          <div className="aguja" ref={maquina} style={hecho ? { display: 'none' } : undefined}><Maquina /></div>
        </div>
      </div>
      <p className="comentario" aria-live="polite">{hecho ? 'Ni un temblor.' : frase}</p>
      {hecho
        ? <button className="boton" onClick={onFin}>Enseñárselo a {NOMBRES[rey]}</button>
        : <button className="boton claro" style={{ visibility: ayuda ? 'visible' : 'hidden' }} onClick={() => j.current && terminar()}>Que lo termine {NOMBRES[rey]}</button>}
    </div>
  )
}
