// Ilustraciones en SVG con estilo de lámina de tatuaje: línea gruesa y colores planos.
const T = '#101416'

const PERSONAJES = {
  melchor: { piel: '#f0c39c', pelo: '#efe9dc', capa: '#c9382f', joya: '#2f8f7f' },
  gaspar: { piel: '#e2a878', pelo: '#9a4a22', capa: '#2f8f7f', joya: '#c9382f' },
  baltasar: { piel: '#7a4a2e', pelo: '#1d1816', capa: '#e9ae2f', joya: '#c9382f' },
}

export function Rey({ quien, className = '' }) {
  const p = PERSONAJES[quien]
  return (
    <svg className={`rey ${className}`} viewBox="0 0 200 250" aria-hidden="true">
      <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 250c2-52 30-74 62-80h52c32 6 60 28 62 80z" fill={p.capa} />
        <path d="M62 172c4 34 14 56 38 78 24-22 34-44 38-78z" fill="#f4ead2" />
        {quien !== 'gaspar' && <path d="M46 96c-4 40-2 62 10 78h88c12-16 14-38 10-78z" fill={p.pelo} />}
        <circle cx="50" cy="118" r="10" fill={p.piel} />
        <circle cx="150" cy="118" r="10" fill={p.piel} />
        <path d="M52 84h96v42c0 32-20 52-48 52s-48-20-48-52z" fill={p.piel} />
        {quien === 'melchor' && <path d="M50 122c8 16 24 14 50 14s42 2 50-14c4 50-18 96-50 106-32-10-54-56-50-106z" fill={p.pelo} />}
        {quien === 'gaspar' && <path d="M50 116c8 22 24 20 50 20s42 2 50-20c4 46-16 78-50 82-34-4-54-36-50-82z" fill={p.pelo} />}
        {quien === 'baltasar' && <path d="M51 124c10 14 24 13 49 13s39 1 49-13c2 36-16 60-49 60s-51-24-49-60z" fill={p.pelo} />}
        <path d="M84 152q16 13 32 0" fill="none" stroke={quien === 'melchor' ? T : '#f4ead2'} />
        <path d="M100 114q9 12-3 14" fill="none" strokeWidth="4" />
        <path d="M68 98q10-7 20 0M112 98q10-7 20 0" fill="none" stroke={quien === 'melchor' ? '#8b857a' : T} />
        <path d="M46 88L36 34l32 24 32-40 32 40 32-24-10 54q-54-14-108 0z" fill="#f2b632" />
        <path d="M46 88q54-14 108 0" fill="none" />
        <circle cx="100" cy="62" r="8" fill={p.joya} strokeWidth="4" />
      </g>
      <g className="parpadeo" fill={T}>
        <circle cx="79" cy="111" r="5" /><circle cx="121" cy="111" r="5" />
      </g>
    </svg>
  )
}

// Camello mirando a la izquierda, dentro de una caja de 260 x 240.
export function CamelloG({ manta = '#c9382f', cuerpo = '#d99a4e', patas = '#b57a38' }) {
  return (
    <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path d="M236 116q18 22 10 50" fill="none" />
      <path d="M118 150l-4 84h16l10-76zM214 150l6 84h-16l-14-76z" fill={patas} />
      <path d="M20 44c6-14 26-20 42-12 12 6 14 18 14 32 0 26 4 44 22 44 16 0 20-14 30-34 12-24 38-24 50 0 8 16 14 24 34 28 26 6 34 26 28 48-4 14-14 18-22 20l4 64h-18l-14-60h-68l-14 60H90l4-68c-30-8-46-36-46-72-8 4-24 4-30-2-6-8-2-12 2-16z" fill={cuerpo} />
      <path d="M58 30l6-14 8 18" fill={cuerpo} />
      <path d="M116 100c10-34 62-36 78 0l4 46q-42 14-86 0z" fill={manta} />
      <path d="M113 126q42 14 84 0" fill="none" stroke="#f2b632" />
      <path d="M22 60q8 4 16 0" fill="none" strokeWidth="4" />
      <path d="M40 42h12" fill="none" strokeWidth="6" />
    </g>
  )
}

// Zapato de salón negro, de punta. Con "nota", asoma un sobre.
export function ZapatoG({ nota = false }) {
  return (
    <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      {nota && <g className="sobre"><g transform="rotate(-9 70 10)"><path d="M28-42h92v84H28z" fill="#f4ead2" /><path d="M28-42l46 38 46-38" fill="none" /><circle cx="74" cy="0" r="10" fill="#c9382f" strokeWidth="4" /></g></g>}
      <path d="M14 34c-8-26 14-32 22-12 10 26 30 40 56 44 24 4 36-10 50-8 34 10 66 32 92 52 4 6-2 10-10 10H130c-34 0-54-22-82-24l-8 24H28C26 86 22 58 14 34z" fill="#2b3337" />
      <path d="M96 68c14 6 30 4 42-8M160 80q-10 6-12 18M180 90q-8 5-9 14" fill="none" stroke="#7f8d92" strokeWidth="4" />
    </g>
  )
}

function Regalo({ x, y, w, h, color, cinta }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={w} height={h} fill={color} /><rect x={w / 2 - 6} width="12" height={h} fill={cinta} strokeWidth="3" />
      <path d={`M${w / 2} 0c-26-2-26-24-10-22 8 2 10 14 10 22 0-8 2-20 10-22 16-2 16 20-10 22z`} fill={cinta} strokeWidth="4" />
    </g>
  )
}

// Xana, la golden retriever de casa. De pie, mirando a la derecha.
export function Xana({ className }) {
  return <svg className={className} viewBox="0 0 164 112" aria-hidden="true"><XanaG /></svg>
}

// Con "pata", levanta la de atrás.
function XanaG({ pata }) {
  return (
    <>
      <g stroke={T} strokeWidth="4.5" strokeLinejoin="round" strokeLinecap="round">
        <path className="rabo" d="M42 50C22 48 6 34 8 10c14 4 34 14 42 34z" fill="#f0c069" />
        <path d="M54 72h13v34H54zM96 72h13v34H96z" fill="#c4832f" />
        <path d="M34 52c2-12 18-14 34-12 16 2 26-2 36-12l22 16c0 18-6 32-16 36-20 6-44 6-58 4-14-4-20-16-18-32z" fill="#e3a84a" />
        {!pata && <path d="M36 66h20l-6 20 1 21H36l-1-22z" fill="#e3a84a" />}<path d="M84 76h17v31H86z" fill="#e3a84a" />
        {pata && <path className="pata" d="M58 62c-2-12-18-14-26-4L4 64c-7 2-5 13 3 12l30 0c10 2 20-4 21-14z" fill="#e3a84a" />}
        <path d="M58 82q12 10 26 1" fill="none" stroke="#f0c069" /><path d="M122 46c4 16-2 28-14 34-6-8-4-22 4-32z" fill="#f6dfa8" />
        <path d="M102 26c2-16 22-24 34-14 5 4 7 8 9 11l11 3c6 3 4 14-4 16-8 2-14 2-20 5-14 5-32-3-30-21z" fill="#e3a84a" />
        <path d="M136 43q3 13 9 12 5-3 2-13z" fill="#e58aa0" strokeWidth="3.5" /><path d="M154 40q-10 4-20 1" fill="none" strokeWidth="3.5" />
        <path d="M110 13c-12 2-18 18-12 34 10 2 18-10 19-24z" fill="#c4832f" />
        <path d="M100 50q10 9 25 2" fill="none" stroke="#c9382f" strokeWidth="7" /><circle cx="116" cy="60" r="5" fill="#f2b632" strokeWidth="3" />
      </g>
      <circle cx="131" cy="23" r="3.6" fill={T} /><ellipse cx="155" cy="28" rx="5" ry="4" fill={T} />
    </>
  )
}

// Xana tumbada, con la cabeza sobre las patas, mirando a la izquierda.
function XanaTumbada() {
  return (
    <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
      <path className="rabo" d="M122 52c14 2 20-6 20-18 12 10 8 30-12 30h-20z" fill="#f0c069" />
      <path d="M42 64c-4-26 14-40 42-40 28 0 46 14 46 40z" fill="#e3a84a" />
      <path d="M92 64c-2-16 8-24 20-24M98 64h26" fill="none" /><path d="M14 52h42v12H14c-8 0-8-12 0-12z" fill="#f0c069" />
      <path d="M8 42c0-7 6-9 14-11 4-12 16-18 28-14 13 4 16 20 10 30-6 9-18 8-30 7-10 0-22 0-22-12z" fill="#e3a84a" />
      <path d="M44 17c14-1 22 16 16 34-12 2-18-12-18-24z" fill="#c4832f" />
      <circle cx="31" cy="34" r="2" fill={T} strokeWidth="3" /><circle cx="10" cy="39" r="3" fill={T} strokeWidth="3" /><path d="M14 47q6 3 12 0" fill="none" strokeWidth="3.5" />
    </g>
  )
}

const huella = (x, y, r) => <path key={x} transform={`translate(${x} ${y}) rotate(${r})`} d="M-2 8c-11 0-11-16-3-19 3 2 3 6 3 19zM3 8c11 0 11-16 3-19-3 2-3 6-3 19z" />

// Salón de casa. Lo importante cabe en 390 x 600; pared y suelo siguen por fuera.
export function SalonG({ vistas, hayNota, nombres, onMirar }) {
  const objeto = (id, zona, marca, dibujo) => (
    <g key={id} className="objeto" role="button" tabIndex="0" aria-label={nombres[id]} onClick={() => onMirar(id)}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onMirar(id) } }}>
      <rect className="zona" x={zona[0]} y={zona[1]} width={zona[2]} height={zona[3]} fill="transparent" />
      {dibujo}
      {(id === 'zapato' ? hayNota : !vistas.includes(id)) && <g transform={`translate(${marca[0]} ${marca[1]})`}><circle className="marca" r="9" fill="#f2b632" stroke={T} strokeWidth="4" /></g>}
    </g>
  )
  return (
    <svg className="salon-dibujo" viewBox="0 0 390 600">
      <rect x="-800" y="-900" width="2000" height="1270" fill="#e9c27c" />
      <rect x="-800" y="370" width="2000" height="1200" fill="#a8623a" />
      <path d="M-800 370h2000" stroke={T} strokeWidth="5" />
      <path d="M-800 356h2000" stroke="#f4ead2" strokeWidth="22" />
      <path d="M-800 440h2000M-800 520h2000M-800 610h2000M60 372v68M250 440v80M110 520v90M330 372v68" stroke="#8a4c2b" strokeWidth="4" />
      <path d="M20 384h150l70 130H60z" fill="#f6d58d" opacity=".5" />
      <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <rect x="24" y="62" width="146" height="176" fill="#9fd3d6" />
        <circle cx="122" cy="116" r="24" fill="#f2b632" />
        <path d="M26 206l22-22h22v-18h28v26h26v-14h26v28h18v30H26z" fill="#2f8f7f" />
        <path d="M97 62v176M24 150h146" stroke="#f4ead2" strokeWidth="10" /><rect x="24" y="62" width="146" height="176" fill="none" />
        <path d="M12 240h170v14H12z" fill="#f4ead2" />
        <path d="M280 330h24v50h-24z" fill="#7a4526" />
        <path d="M292 58l52 84h-22l48 80h-24l46 112H192l46-112h-24l48-80h-22z" fill="#2f7a5f" />
        <path d="M244 168q46 24 92 0M222 260q70 34 140 0" fill="none" stroke="#f2b632" />
        {[[276, 120, '#c9382f'], [308, 206, '#f2b632'], [262, 226, '#c9382f'], [330, 300, '#c9382f'], [250, 306, '#f4ead2']].map(([x, y, c]) => <circle key={y} cx={x} cy={y} r="10" fill={c} strokeWidth="4" />)}
        <path d="M292 26l8 18 20 2-15 13 5 20-18-11-18 11 5-20-15-13 20-2z" fill="#f2b632" />
      </g>
      <g fill="#6d3a20">{[[172, 452, 70], [212, 470, 76], [256, 462, 84], [300, 478, 88], [344, 468, 92], [386, 480, 94]].map((h) => huella(...h))}</g>
      {objeto('copas', [6, 268, 170, 128], [92, 276], (
        <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M26 346l-6 66M154 346l6 66" strokeWidth="9" /><path d="M8 334h166v16H8z" fill="#7a4526" />
          {[24, 52, 80].map((x) => <g key={x}><path d={`M${x - 9} 290h18q0 22-9 22t-9-22z`} fill="#e4f0ec" strokeWidth="4" /><path d={`M${x} 312v20m-7 0h14`} fill="none" strokeWidth="4" /></g>)}
          <ellipse cx="134" cy="330" rx="32" ry="6" fill="#f4ead2" strokeWidth="4" />
          <path d="M112 326c0-22 40-26 44-2z" fill="#d99a4e" /><path d="M124 314l8-4M142 312l6 5" stroke="#c9382f" />
        </g>
      ))}
      {objeto('regalos', [202, 336, 186, 104], [296, 350], (
        <g stroke={T} strokeWidth="5" strokeLinejoin="round">
          <Regalo x={212} y={372} w={62} h={56} color="#c9382f" cinta="#f2b632" /><Regalo x={318} y={364} w={60} h={66} color="#2f6f8f" cinta="#f4ead2" /><Regalo x={266} y={392} w={64} h={42} color="#f4ead2" cinta="#c9382f" />
        </g>
      ))}
      {objeto('cubo', [84, 408, 84, 84], [126, 412], (
        <g stroke={T} strokeWidth="5" strokeLinejoin="round">
          <path d="M96 432l10 54h40l10-54z" fill="#8fa6ab" /><ellipse cx="126" cy="432" rx="30" ry="8" fill="#4d6267" /><path d="M98 436c4 34 52 34 56 0" fill="none" strokeWidth="4" />
        </g>
      ))}
      {objeto('xana', [204, 434, 158, 74], [262, 440], <g transform="translate(212 438)"><XanaTumbada /></g>)}
      {objeto('zapato', [10, 498, 180, 100], [150, 510], <g transform="translate(24 514) scale(.66)"><ZapatoG nota={hayNota} /></g>)}
      {objeto('otroZapato', [206, 498, 176, 100], [334, 552], (
        <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M228 524l14-14 16 6 12-10 14 16z" fill="#101416" stroke="#4d5a5e" strokeWidth="3" />
          <path d="M222 522h64c4 20 22 26 48 30 22 4 32 14 32 26H222z" fill="#8a5a2b" /><path d="M218 578h150v14H218z" fill="#f4ead2" />
          <path d="M292 540l12-10M306 548l10-10" stroke="#f4ead2" strokeWidth="4" />
        </g>
      ))}
    </svg>
  )
}

export function Maquina({ className, style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 120 150" aria-hidden="true">
      <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M4 146L26 112" stroke="#d6dde0" strokeWidth="4" />
        <path d="M20 108l14 10 22-32-14-10z" fill="#b8c2c6" />
        <path d="M40 78l20 14 14-20-20-14z" fill="#c9382f" />
        <path d="M52 52l32 22 26-38-32-22z" fill="#f2b632" />
        <circle cx="74" cy="38" r="9" fill="#101416" /><circle cx="92" cy="50" r="9" fill="#101416" />
      </g>
    </svg>
  )
}

const QR = '1110110111 1010011101 1110100111 0001011000 1101101011 0110010110 1010111001 1110001101 1010110010 1110011011'.split(' ')

export function Lamina({ dibujo }) {
  if (dibujo === 'camello')
    return <svg viewBox="-10 0 280 250"><CamelloG manta="#101416" cuerpo="#f7f2e4" patas="#101416" /><path d="M150 118l12-22 10 24" stroke="#f7f2e4" strokeWidth="5" fill="none" /></svg>
  if (dibujo === 'qr')
    return <svg viewBox="-1 -1 12 12">{QR.flatMap((f, y) => [...f].map((c, x) => c === '1' && <rect key={x + '-' + y} x={x} y={y} width="1.02" height="1.02" fill={T} />))}</svg>
  if (dibujo === 'roscon')
    return (
      <svg viewBox="0 0 260 220"><g stroke={T} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <path fillRule="evenodd" d="M130 30c70 0 112 34 112 80s-42 80-112 80S18 156 18 110s42-80 112-80zm0 54c-28 0-44 10-44 26s16 26 44 26 44-10 44-26-16-26-44-26z" fill="#d99a4e" />
        <path d="M112 42l34 2-6 26-24-2z" fill="#f4ead2" /><path d="M42 96l24-14 8 22-22 10z" fill="#c9382f" />
        <path d="M190 72l28 16-14 20-22-18z" fill="#2f8f7f" /><path d="M70 146l24-4 6 24-22 4z" fill="#2f8f7f" />
        <path d="M160 150l26-10 10 18-26 16z" fill="#c9382f" />
      </g></svg>
    )
  return (
    <svg viewBox="0 0 260 220"><g stroke={T} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M130 34c50-4 74 28 70 72-4 48-32 82-72 80-42-2-70-36-70-80 0-42 26-70 72-72z" fill="#f7dfc4" />
      <path d="M62 82c10-54 124-66 134-4M80 56l8 22M104 44l4 22M130 40l0 22M156 44l-6 22M178 56l-10 20" />
      <circle cx="104" cy="106" r="11" /><circle cx="158" cy="100" r="15" /><path d="M106 107h.1M160 102h.1" strokeWidth="9" />
      <path d="M130 108l-8 26 14 2M96 150c18 22 50 22 68-4z" /><path d="M108 156h48" strokeWidth="3" />
    </g></svg>
  )
}

export function Mundo({ neon, pis }) {
  // Local abierto: el escaparate queda alto para que no lo tapen los botones.
  const Local = ({ x, color, cartel, cartelColor, toldo, children }) => (
    <g transform={`translate(${x} 0)`}>
      <rect y="190" width="380" height="460" fill={color} />
      <rect x="20" y="222" width="340" height="60" fill={cartelColor} stroke={T} strokeWidth="5" />
      <text x="190" y="264" className="rotulo" fill="#f4ead2">{cartel}</text>
      <rect x="30" y="300" width="320" height="350" fill="#f6dfa8" stroke={T} strokeWidth="5" />
      <g stroke={T} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        {children}
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${14 + i * 44} 294h44v36q-22 26-44 0z`} fill={toldo[i % 2]} />)}
      </g>
    </g>
  )
  return (
    <svg className="mundo" viewBox="0 0 2900 844" aria-hidden="true">
      <path d="M0 250h90v-80h120v50h150v-110h90v90h160v-60h130v90h120v-130h110v90h170v-50h140v80h120v-100h90v70h160v-80h130v90h140v-60h170v-60h100v110h140v-80h150v60h170v-90h150v390H0z" fill="#7fb9b8" />
      <rect x="-500" y="210" width="500" height="440" fill="#b9826a" />
      <Local x={0} color="#d9a35c" cartel="Kiosko" cartelColor="#2f6f8f" toldo={['#c9382f', '#f4ead2']}>
        {['#c9382f', '#f2b632', '#2f8f7f', '#e58aa0'].map((c, i) => (
          <g key={c} transform={`translate(${52 + i * 50} 372)`}><path d="M0 12h38v50H0z" fill="#e4f0ec" /><path d="M2 32h34v28H2z" fill={c} strokeWidth="3" /><path d="M-3 2h44v12H-3z" fill="#7a4526" /></g>
        ))}
        <path d="M36 436h308" />
        {['#2f8f7f', '#f2b632', '#c9382f', '#2f6f8f'].map((c, i) => <g key={c}><rect x={46 + i * 50} y="450" width="40" height="54" fill={c} /><path d={`M${54 + i * 50} 464h24M${54 + i * 50} 474h16`} stroke="#f4ead2" strokeWidth="4" /></g>)}
        <g transform="translate(296 400)"><path d="M0 0v34" strokeWidth="6" /><circle r="24" fill="#e58aa0" /><path d="M0 0c4-8 14-2 10 8-6 12-24 6-22-8C-8-18 14-20 20-6" fill="none" stroke="#f4ead2" /></g>
      </Local>
      <Local x={400} color="#4f7f8c" cartel="Music Store" cartelColor="#101416" toldo={['#e58aa0', '#f4ead2']}>
        <text x="94" y="443" className="escaparate" stroke="none">NIÑA POLACA</text>
        <g transform="translate(94 388) scale(.84)"><circle r="44" fill="#101416" stroke="#4d5a5e" strokeWidth="4" /><circle r="31" fill="none" stroke="#4d5a5e" strokeWidth="2" /><circle r="15" fill="#e58aa0" /><circle r="3" fill={T} /></g>
        <g transform="translate(94 480)"><circle r="27" fill="#e07b2e" /><path d="M-27 0h54M0-27v54M-19-19q15 19 0 38M19-19q-15 19 0 38" fill="none" strokeWidth="3.5" /></g>
        <text x="94" y="526" className="escaparate" stroke="none">ZAC EFRON</text>
        <g transform="translate(216 -14)">
          <path d="M-28 372l-44 22 12 40 22-8v52h76v-52l22 8 12-40-44-22q-28 20-56 0z" fill="#c9382f" />
          <path d="M-38 484h76l8 66h-34l-12-40-12 40h-34z" fill="#f4ead2" /><path d="M-24 488v58M24 488v58" stroke="#c9382f" />
          <text y="418" className="escaparate" stroke="none" style={{ fill: '#f4ead2' }}>HIGH</text><text y="434" className="escaparate" stroke="none" style={{ fill: '#f4ead2' }}>SCHOOL</text><text y="450" className="escaparate" stroke="none" style={{ fill: '#f2b632' }}>MUSICAL</text>
        </g>
        <path d="M300 408v-26l24-6v26M312 454v-22l20-5v22" fill="none" stroke="#a82a23" />
      </Local>
      <g transform="translate(-620 0)">
      <rect x="1400" y="300" width="560" height="350" fill="#c9b98f" />
      <path d="M1400 300h560" stroke="#a3936b" strokeWidth="12" />
      </g>
      <rect x="-500" y="650" width="3900" height="194" fill="#8b9690" />
      <path d="M-500 650h3900" stroke="#dcd6c2" strokeWidth="10" />
      <path d="M-500 716h3900" stroke="#6f7a75" strokeWidth="6" />

      <g fill="#5d6863">{Array.from({ length: 17 }, (_, i) => huella(20 + i * 58, i % 2 ? 676 : 694, 88))}</g>
      <g transform="translate(-620 0)">
      <g transform="translate(1960 0)">
        <rect y="170" width="440" height="480" fill="#1f5a52" />
        <path d="M0 170h440" stroke="#f2b632" strokeWidth="10" />
        <rect x="24" y="200" width="392" height="140" rx="10" fill="#0a1a1b" stroke={T} strokeWidth="5" />
        <g className="neon">
          {['n3', 'n2', 'n1'].map((c) => (
            <g key={c} className={c}>
              <text x="220" y="272" className="t1">{neon[0]}</text><text x="220" y="320" className="t2">{neon[1]}</text>
            </g>
          ))}
        </g>
        <rect x="30" y="372" width="190" height="210" fill="#f6c667" stroke={T} strokeWidth="6" />
        <g stroke={T} strokeWidth="4"><rect x="52" y="394" width="60" height="76" fill="#f4ead2" /><rect x="136" y="394" width="60" height="76" fill="#f4ead2" /><rect x="52" y="488" width="60" height="76" fill="#f4ead2" /><rect x="136" y="488" width="60" height="76" fill="#f4ead2" />
          <path d="M82 455c-34-26-12-48 0-30 12-18 34 4 0 30z" fill="#c9382f" /><path d="M166 406l7 18 18 4-15 11 3 20-13-11-13 11 3-20-15-11 18-4z" fill="#2f8f7f" />
          <path d="M82 498v54M66 512h32M66 536q16 26 32 0" fill="none" /><path d="M150 540q16-50 32-30-6 34-32 30z" fill="#e9ae2f" />
        </g>
        <rect x="252" y="372" width="156" height="278" fill="#8f2b25" stroke={T} strokeWidth="6" />
        <rect x="274" y="394" width="112" height="130" fill="#f6c667" stroke={T} strokeWidth="5" />
        <circle cx="386" cy="556" r="7" fill="#f2b632" stroke={T} strokeWidth="3" />
        <text x="330" y="454" className="aviso">Solo</text><text x="330" y="478" className="aviso">el día 6</text>
      </g>
      <rect x="2400" y="230" width="500" height="420" fill="#d9a35c" />
      <path d="M2460 290h90v110h-90zM2620 290h90v110h-90z" fill="#0b1f24" />
      <g transform="translate(1540 432) scale(.95)"><CamelloG manta="#e9ae2f" /></g>
      <g transform="translate(1640 446) scale(.95)"><CamelloG manta="#2f8f7f" cuerpo="#c98a40" /></g>
      <g transform="translate(1745 460) scale(.95)"><CamelloG /><rect x="140" y="106" width="44" height="30" fill="#f4ead2" stroke={T} strokeWidth="4" /><text x="162" y="127" style={{ font: '700 14px Alegreya Sans', textAnchor: 'middle' }}>MULTA</text></g>
      </g>
      {pis && (
        <g transform="translate(1338 574)">
          <ellipse className="charco" cx="2" cy="110" rx="42" ry="8" fill="#f2d95c" />
          <path className="chorro" d="M44 80Q14 74 4 108" fill="none" stroke="#f2d95c" strokeWidth="5" strokeLinecap="round" />
          <XanaG pata />
        </g>
      )}
    </svg>
  )
}
