import { useEffect, useRef } from 'react'
import { Mundo } from '../dibujos.jsx'

const PUERTA = 1560
const ALTO = 844

// La calle, de día. "camara" es el punto que se mira; al cambiar, se desplaza hasta él.
export default function Calle({ neon = ['TATTOO', 'LOS TRES REYES'], camara = PUERTA, pis }) {
  const caja = useRef(null)
  const mundo = useRef(null)
  const x = useRef(camara)

  useEffect(() => {
    let raf, antes = performance.now()
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
    const cuadro = (t) => {
      const dt = Math.min(50, t - antes) / 1000
      antes = t
      const { clientWidth: w, clientHeight: h } = caja.current
      const escala = h / ALTO
      x.current = quieto ? camara : x.current + (camara - x.current) * (1 - Math.exp(-3.2 * dt))
      mundo.current.style.transform = `translate3d(${w / 2 - x.current * escala}px, 0, 0)`
      raf = requestAnimationFrame(cuadro)
    }
    raf = requestAnimationFrame(cuadro)
    return () => cancelAnimationFrame(raf)
  }, [camara])

  return (
    <div className="calle" ref={caja}>
      <div className="cielo" />
      <div className="pista" ref={mundo}><Mundo neon={neon} pis={pis} /></div>
    </div>
  )
}
