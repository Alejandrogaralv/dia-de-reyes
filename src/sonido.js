// Sonidos sintetizados: no hay ficheros de audio que cargar.
let ctx = null
let mudo = false
let zumbido = null
let caducado = false // el audio se cortó al salir de la app

export function activar() {
  const AC = window.AudioContext || window.webkitAudioContext
  if (!AC) return
  if (ctx && caducado) {
    zumbar(false)
    pararMusica()
    ctx.close().catch(() => {})
    ctx = null
  }
  if (!ctx) {
    caducado = false
    const nuevo = (ctx = new AC())
    // Llamadas, Siri...: iOS lo interrumpe sin ocultar la página.
    nuevo.onstatechange = () => { if (ctx === nuevo && nuevo.state === 'interrupted') caducado = true }
  }
  if (ctx.state !== 'running') ctx.resume()
  if (quiereMusica && !sonando) empezarMusica()
}

export function silenciar(v) {
  mudo = v
  if (v) { zumbar(false); pararMusica() } else if (quiereMusica) empezarMusica()
}

function nota(freq, cuando = 0, dur = 0.12, tipo = 'triangle', vol = 0.12) {
  if (!ctx || mudo) return
  const t = ctx.currentTime + cuando
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = tipo
  o.frequency.value = freq
  g.gain.setValueAtTime(0.0001, t)
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(ctx.destination)
  o.start(t)
  o.stop(t + dur + 0.05)
}

export const toque = () => nota(420, 0, 0.07)
export const paso = () => nota(95, 0, 0.09, 'sine', 0.2)
export const no = () => { nota(190, 0, 0.12, 'square', 0.05); nota(140, 0.1, 0.18, 'square', 0.05) }
export const campanilla = () => { nota(1318, 0, 0.7, 'sine'); nota(1046, 0.18, 0.9, 'sine') }
export const golpe = (n) => { nota(110 + n * 50, 0, 0.16, 'sine', 0.3); nota(620 + n * 180, 0.03, 0.2) }
export const fanfarria = () =>
  [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => nota(f, i * 0.13, i === 6 ? 1.2 : 0.22, 'triangle', 0.16))

export function zumbar(si) {
  if (si && ctx && !mudo && !zumbido) {
    const o = ctx.createOscillator()
    const f = ctx.createBiquadFilter()
    const g = ctx.createGain()
    o.type = 'sawtooth'
    o.frequency.value = 92
    f.type = 'lowpass'
    f.frequency.value = 750
    g.gain.value = 0.06
    o.connect(f).connect(g).connect(ctx.destination)
    o.start()
    zumbido = { o, g }
  } else if (!si && zumbido) {
    zumbido.g.gain.setTargetAtTime(0, ctx.currentTime, 0.03)
    zumbido.o.stop(ctx.currentTime + 0.2)
    zumbido = null
  }
}

// Música de fondo. "tienda" es el audio de src/musica; "villancicos", 8 bits generados aquí.
const canciones = Object.values(import.meta.glob('./musica/*.{mp3,m4a,aac,wav,MP3,M4A}', { eager: true, query: '?url', import: 'default' }))
const VOLUMEN_CANCION = 0.28
const VOLUMEN_VILLANCICOS = 0.2
let quiereMusica = null
let sonando = null
let cancion = null
let compas = 0 // por dónde van los villancicos, para seguir ahí

export function musica(cual) {
  if (cual === quiereMusica) return
  quiereMusica = cual
  pararMusica()
  empezarMusica()
}

// Se descarga antes de llegar a la tienda para que entre a tiempo.
export function prepararCancion() {
  if (!ctx || !canciones.length) return Promise.reject()
  cancion ||= fetch(canciones[0]).then((r) => r.arrayBuffer()).then((b) => ctx.decodeAudioData(b))
  cancion.catch(() => { cancion = null })
  return cancion
}

function pararMusica() {
  if (!sonando) return
  const { g, parar } = sonando
  sonando = null
  g.gain.cancelScheduledValues(ctx.currentTime)
  g.gain.setTargetAtTime(0, ctx.currentTime, 0.2)
  setTimeout(() => { parar(); g.disconnect() }, 1000)
}

async function empezarMusica() {
  if (!ctx || mudo || sonando || !quiereMusica) return
  const g = ctx.createGain()
  g.connect(ctx.destination)
  const esta = (sonando = { g, parar: () => {} })
  if (quiereMusica === 'tienda') {
    try {
      const buffer = await prepararCancion()
      if (sonando !== esta) return
      const f = ctx.createBufferSource()
      f.buffer = buffer; f.loop = true
      g.gain.value = VOLUMEN_CANCION
      f.connect(g); f.start()
      esta.parar = () => f.stop()
      return
    } catch { if (sonando !== esta) return }
  }
  g.gain.value = VOLUMEN_VILLANCICOS
  esta.parar = villancicos(g)
}

// Villancicos populares, sin derechos: Jingle Bells y Deck the Halls.
// Cada nota es [semitonos sobre do, corcheas]; los acordes, uno por compás de 8 corcheas.
const DO = [0, 4, 7], FA = [5, 9, 12], SOL = [-5, -1, 2]
const JINGLE = [[4, 2], [4, 2], [4, 4], [4, 2], [4, 2], [4, 4], [4, 2], [7, 2], [0, 3], [2, 1], [4, 8], [5, 2], [5, 2], [5, 3], [5, 1], [5, 2], [4, 2], [4, 2], [4, 1], [4, 1]]
const DECK = [[7, 3], [5, 1], [4, 2], [2, 2], [0, 2], [2, 2], [4, 2], [0, 2], [2, 1], [4, 1], [5, 1], [2, 1], [4, 3], [2, 1], [0, 2], [-1, 2], [0, 4]]
const PIEZAS = [
  {
    notas: [...JINGLE, [4, 2], [2, 2], [2, 2], [4, 2], [2, 4], [7, 4], ...JINGLE, [7, 2], [7, 2], [5, 2], [2, 2], [0, 8]],
    acordes: [DO, DO, DO, DO, FA, DO, SOL, SOL, DO, DO, DO, DO, FA, DO, SOL, DO],
  },
  {
    notas: [...DECK, ...DECK, [2, 3], [4, 1], [5, 2], [2, 2], [4, 3], [5, 1], [7, 2], [2, 2], [4, 1], [6, 1], [7, 2], [9, 1], [11, 1], [12, 2], [11, 2], [9, 2], [7, 4],
      [7, 3], [5, 1], [4, 2], [2, 2], [0, 2], [2, 2], [4, 2], [0, 2], [9, 1], [9, 1], [9, 1], [9, 1], [7, 3], [5, 1], [4, 2], [2, 2], [0, 4]],
    acordes: [DO, DO, SOL, DO, DO, DO, SOL, DO, SOL, DO, SOL, SOL, DO, DO, FA, DO],
  },
]

function villancicos(salida) {
  const P = 0.155 // segundos por corchea
  const ruido = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate)
  ruido.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1 })
  const tono = (semi, t, dur, tipo, vol) => {
    const o = ctx.createOscillator(), e = ctx.createGain()
    o.type = tipo
    o.frequency.value = 523.25 * 2 ** (semi / 12)
    e.gain.setValueAtTime(vol, t); e.gain.setValueAtTime(vol, t + dur * 0.6); e.gain.linearRampToValueAtTime(0, t + dur)
    o.connect(e).connect(salida); o.start(t); o.stop(t + dur)
  }
  const golpecito = (t, vol) => {
    const f = ctx.createBufferSource(), e = ctx.createGain()
    f.buffer = ruido
    e.gain.setValueAtTime(vol, t); e.gain.linearRampToValueAtTime(0, t + 0.04)
    f.connect(e).connect(salida); f.start(t)
  }
  // Se pasa cada pieza a una rejilla de corcheas para ir programándola poco a poco.
  const rejilla = PIEZAS.flatMap(({ notas, acordes }) => {
    const pasos = Array.from({ length: acordes.length * 8 }, (_, i) => ({ acorde: acordes[i >> 3], k: i % 8 }))
    let i = 0
    for (const [semi, dur] of notas) { pasos[i].nota = [semi, dur]; i += dur }
    return pasos
  })
  let n = compas * 8, cuando = ctx.currentTime + 0.15
  const programar = () => {
    if (cuando < ctx.currentTime) cuando = ctx.currentTime + 0.05
    while (cuando < ctx.currentTime + 0.6) {
      const { nota: v, acorde, k } = rejilla[n % rejilla.length]
      if (v) tono(v[0], cuando, v[1] * P * 0.9, 'square', 0.06)
      tono(acorde[k % 3], cuando, P * 0.5, 'square', 0.014)
      if (k % 2 === 0) tono(acorde[k % 4 ? 2 : 0] - 24, cuando, P * 1.6, 'triangle', 0.16)
      golpecito(cuando, k % 4 === 2 ? 0.05 : 0.015)
      n++; cuando += P
      compas = (n % rejilla.length) >> 3
    }
  }
  programar()
  const reloj = setInterval(programar, 200)
  return () => clearInterval(reloj)
}

// El chorrito de Xana.
export function pis() {
  if (!ctx || mudo) return
  const t = ctx.currentTime + 0.9, dur = 2.4
  const b = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate)
  b.getChannelData(0).forEach((_, i, d) => { d[i] = Math.random() * 2 - 1 })
  const f = ctx.createBufferSource(), q = ctx.createBiquadFilter(), g = ctx.createGain()
  f.buffer = b; q.type = 'bandpass'; q.frequency.value = 3200; q.Q.value = 1.4
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.09, t + 0.2); g.gain.setValueAtTime(0.09, t + dur - 0.6); g.gain.linearRampToValueAtTime(0, t + dur)
  f.connect(q).connect(g).connect(ctx.destination); f.start(t)
}

// Al bloquear el móvil o cambiar de app, silencio. Al volver se intenta seguir donde estaba,
// pero iOS suele dejar inservible el audio anterior: con el primer toque se crea uno nuevo (ver activar).
document.addEventListener('visibilitychange', () => {
  if (!ctx) return
  if (document.hidden) {
    caducado = true
    zumbar(false)
    pararMusica()
    ctx.suspend().catch(() => {})
  } else {
    ctx.resume().then(empezarMusica).catch(() => {})
  }
})
