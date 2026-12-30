import { useEffect, useState } from 'react'
import { Rey, ZapatoG } from './dibujos.jsx'
import { disenos } from './disenos.js'
import { guion } from './guion.js'
import { regalo } from './regalo.js'
import * as sonido from './sonido.js'
import Calle from './escenas/Calle.jsx'
import Catalogo from './escenas/Catalogo.jsx'
import Dialogo from './escenas/Dialogo.jsx'
import Descubrir from './escenas/Descubrir.jsx'
import Salon from './escenas/Salon.jsx'
import Tatuar from './escenas/Tatuar.jsx'
import { Caja, Vale } from './escenas/Final.jsx'

// Solo en desarrollo: /?escena=tatuar salta directamente a esa parte.
const atajo = import.meta.env.DEV && new URLSearchParams(location.search).get('escena')

export default function App() {
  const [escena, setEscena] = useState(atajo || 'titulo')
  const [rey, setRey] = useState('baltasar')
  const [primero, setPrimero] = useState(0) // diseño que se tatúa antes
  const [turno, setTurno] = useState(0) // cuántos lleva ya hechos
  const [habla, setHabla] = useState(null)
  const [mudo, setMudo] = useState(false)
  const nodo = guion[escena]
  const diseno = disenos[(primero + turno) % disenos.length]
  const tatuado = () => {
    if (turno < disenos.length - 1) { setTurno(turno + 1); setEscena('otro') } else setEscena('hecho')
  }

  useEffect(() => { if (nodo?.sonido) sonido[nodo.sonido]() }, [escena])
  useEffect(() => { sonido.musica(nodo?.musica || 'villancicos') }, [nodo?.musica])
  useEffect(() => { if (escena === 'kiosko') sonido.prepararCancion().catch(() => {}) }, [escena])
  useEffect(() => { disenos.forEach((d) => { new Image().src = d }) }, [])

  const dialogo = nodo && (
    <Dialogo key={escena} lineas={nodo.lineas} opciones={nodo.opciones} rey={rey}
      xana={nodo.pis ? null : nodo.fondo === 'calle' || nodo.reyes === 'todos' ? (nodo.llega ? 'xana llega' : 'xana') : null} onHabla={setHabla}
      onOpcion={(o) => { if (o.guarda?.rey) setRey(o.guarda.rey); if (o.guarda?.primero !== undefined) setPrimero(o.guarda.primero); setEscena(o.ir) }}
      onFin={() => setEscena(nodo.ir)} />
  )
  const enCalle = nodo?.fondo === 'calle'

  return (
    <main className="movil" onPointerDownCapture={sonido.activar} onPointerUpCapture={sonido.activar}>
      {escena === 'titulo' && (
        <div className="titulo">
          <svg className="zapato-titulo" viewBox="-20 -70 270 210" aria-hidden="true"><ZapatoG nota /></svg>
          <h1>Día<br />de Reyes</h1>
          <p>Una historia corta en la que {regalo.para} busca su regalo y acaba donde no se lo espera.</p>
          <button className="boton" onClick={() => { sonido.campanilla(); setEscena('salon') }}>Empezar</button>
          <small>Mejor con sonido</small>
        </div>
      )}
      {enCalle && <Calle neon={nodo.neon} camara={nodo.camara} pis={nodo.pis} />}
      {escena === 'salon' && <Salon onFin={() => setEscena('kiosko')} />}
      {nodo && !enCalle && (
        <div className="estudio">
          <div className="pared" aria-hidden="true"><i /><i /><i /></div>
          <div className={`reparto ${nodo.reyes === 'todos' ? 'tres' : 'uno'}`}>
            {(nodo.reyes === 'todos' ? ['melchor', 'gaspar', 'baltasar'] : [rey]).map((r) => (
              <Rey key={r} quien={r} className={habla === r ? 'habla' : ''} />
            ))}
          </div>
          <div className="mostrador" aria-hidden="true" />
        </div>
      )}
      {dialogo}
      {escena === 'catalogo' && <Catalogo rey={rey} onFin={() => setEscena('fondoCarpeta')} />}
      {escena === 'descubrir' && <Descubrir onFin={() => setEscena('cual')} />}
      {escena === 'tatuar' && <Tatuar diseno={diseno} numero={turno + 1} total={disenos.length} rey={rey} onFin={tatuado} />}
      {escena === 'caja' && <Caja onAbrir={() => setEscena('vale')} />}
      {escena === 'vale' && <Vale rey={rey} disenos={disenos} onReiniciar={() => { setTurno(0); setEscena('titulo') }} />}
      {escena !== 'vale' && <button className={`mudo ${escena === 'titulo' || escena === 'salon' || enCalle ? 'de-dia' : ''}`} aria-pressed={mudo} aria-label={mudo ? 'Activar sonido' : 'Quitar sonido'}
        onClick={() => { sonido.silenciar(!mudo); setMudo(!mudo) }}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" />{mudo ? <path d="M17 9l5 6M22 9l-5 6" /> : <path d="M17 9q2 3 0 6M20 6q4 6 0 12" />}
        </svg>
      </button>}
    </main>
  )
}
