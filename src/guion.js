import { regalo } from './regalo.js'

const { para, departe } = regalo
export const NOMBRES = { melchor: 'Melchor', gaspar: 'Gaspar', baltasar: 'Baltasar' }

// La mañana del 6 en el salón: al tocar todas las pistas aparece la nota en el zapato.
export const salon = {
  inicio: '6 de enero, por la mañana. Han venido los Reyes. Echa un vistazo a ver qué han dejado.',
  pistas: {
    copas: 'Las tres copas, vacías. Del roscón queda un trozo. El de la faba, claro.',
    cubo: 'El agua de los camellos, ni gota. Y hay huellas que van hacia la puerta.',
    regalos: 'Regalos para todo el mundo. Miras las etiquetas dos veces: ninguna es tuya.',
    xana: 'Xana, tumbada encima de las huellas. Tres camellos en casa y ni un ladrido.',
    otroZapato: `El zapato de ${departe}: carbón. Se veía venir.`,
  },
  zapatoVacio: 'Tu zapato. Vacío. Algo tiene que haber por aquí, sigue mirando.',
  aparece: 'Espera, ¿eso de tu zapato estaba antes?',
  nombres: { copas: 'Las copas y el roscón', cubo: 'El cubo de los camellos', regalos: 'Los regalos del árbol', xana: 'Xana', otroZapato: `El zapato de ${departe}`, zapato: 'Tu zapato' },
}
export const nota = {
  saludo: `${para}:`,
  parrafos: ['No nos hemos olvidado de ti. Es que lo tuyo no cabía en el zapato.', 'Sal a la calle y sigue las huellas.'],
  firma: 'M., G. y B.',
  posdata: 'P. D.: Ven desayunada.',
  boton: 'Seguir las huellas',
}

// Cada nodo: líneas de diálogo y, al final, opciones o el nodo siguiente (ir).
// "rey" es quien haya elegido Andrea. Un texto { melchor, gaspar, baltasar } cambia según ese rey.
export const guion = {
  // Paseo siguiendo las huellas. Entre o no entre en cada sitio, acaba en el siguiente.
  kiosko: {
    fondo: 'calle', camara: 190, llega: true,
    lineas: [{ texto: 'Xana se apunta al paseo.' }, { texto: 'Las huellas pasan por delante del kiosko. Hay chuches.' }],
    opciones: [{ texto: 'Entro un momentito', ir: 'kioskoNo' }, { texto: 'Sigo las huellas', ir: 'fans' }],
  },
  kioskoNo: {
    fondo: 'calle', camara: 190,
    lineas: [{ texto: 'No, mejor no, que comemos dentro de poco.' }, { texto: 'Y luego dices que no tienes hambre.' }],
    ir: 'fans',
  },
  fans: {
    fondo: 'calle', camara: 590, llega: true, musica: 'tienda',
    lineas: [
      { texto: 'Una tienda de música. En el escaparate, Zac Efron y el pijama de High School Musical.' },
      { texto: 'Y de fondo suena High School Musical. Xana mueve el rabo.' },
    ],
    opciones: [{ texto: 'Entro. Lo necesito', ir: 'fansNo' }, { texto: 'Sigo, pero me duele', ir: 'fansSigue' }],
  },
  fansNo: {
    fondo: 'calle', camara: 590, musica: 'tienda',
    lineas: [{ texto: 'No, que el pijama de High School Musical ya lo tienes.' }, { texto: 'Con ese es suficiente.' }, { texto: 'Oye, a Xana le gusta Niña Polaca. Habrá que escucharlos más...' }],
    ir: 'camellos',
  },
  fansSigue: {
    fondo: 'calle', camara: 590, musica: 'tienda',
    lineas: [{ texto: 'Qué fuerza de voluntad. Total, el pijama ya lo tienes.' }, { texto: 'Anda, un disco de Niña Polaca... Interesante...' }],
    ir: 'camellos',
  },
  camellos: {
    fondo: 'calle', camara: 1170, llega: true,
    lineas: [{ texto: 'Las huellas acaban en tres camellos en doble fila.' }, { texto: 'Xana les ladra. A buenas horas.' }, { texto: 'Uno tiene multa. En festivo.' }],
    ir: 'pis',
  },
  pis: {
    fondo: 'calle', camara: 1290, pis: true, sonido: 'pis',
    lineas: [{ texto: 'Xana huele al de la multa, levanta la pata y... ay, no.' }, { texto: 'Pues sí. Hoy no es su día.' }, { texto: 'Disimula. Tú no conoces a esta perra.' }],
    ir: 'puerta',
  },
  puerta: {
    fondo: 'calle', llega: true,
    lineas: [{ texto: 'Anda, un estudio de tatuajes.' }, { texto: 'Juraría que ayer esto no estaba aquí.' }],
    opciones: [
      { texto: '¿Y si entramos?', ir: 'dentro' },
      { texto: 'Paso, que se enfría el chocolate', ir: 'puertaNo' },
    ],
  },
  puertaNo: {
    fondo: 'calle', neon: [para.toUpperCase(), 'ENTRA'],
    lineas: [{ texto: 'El neón parpadea y cambia de letras.' }, { texto: 'Vale. Eso ha sido bastante directo.' }],
    opciones: [
      { texto: 'Entro, entro', ir: 'dentro' },
      { texto: `Habrá más gente que se llame ${para}`, ir: 'puertaNo2' },
    ],
  },
  puertaNo2: {
    fondo: 'calle', neon: ['SÍ, TÚ', 'LA DEL MÓVIL'],
    lineas: [{ texto: 'Uno de los camellos te mira y suspira.' }],
    opciones: [{ texto: 'Que sí, que ya entro', ir: 'dentro' }],
  },

  dentro: {
    reyes: 'todos', sonido: 'campanilla',
    lineas: [
      { texto: 'Dentro huele a tinta, a desinfectante y un poco a camello.' },
      { texto: 'Xana ha entrado la primera, como si tuviera cita.' },
      { quien: 'melchor', texto: '¡Buenos días! Abrimos un día al año, así que llegas de milagro.' },
      { quien: 'gaspar', texto: 'Lo de los regalos es para pagar el alquiler. Lo nuestro es esto.' },
      { quien: 'baltasar', texto: `${para}, ¿verdad? Tienes reserva.` },
    ],
    opciones: [
      { texto: '¿Reserva? ¿Yo?', ir: 'reserva' },
      { texto: '¿Sois quienes creo que sois?', ir: 'quienes' },
    ],
  },
  quienes: {
    reyes: 'todos',
    lineas: [{ quien: 'gaspar', texto: 'Somos tres autónomos con corona. Hasta ahí puedo leer.' }],
    ir: 'reserva',
  },
  reserva: {
    reyes: 'todos',
    lineas: [
      { quien: 'baltasar', texto: `Aquí lo pone: «${para}. Vendrá sin saber a qué viene».` },
      { quien: 'melchor', texto: 'Eres tú, clavada. ¿Quién quieres que te atienda?' },
    ],
    opciones: [
      { texto: 'Melchor', detalle: 'Dos mil años de pulso firme', ir: 'ficha', guarda: { rey: 'melchor' } },
      { texto: 'Gaspar', detalle: 'Perfeccionista. Mide todo dos veces', ir: 'ficha', guarda: { rey: 'gaspar' } },
      { texto: 'Baltasar', detalle: 'El que pone la música', ir: 'ficha', guarda: { rey: 'baltasar' } },
    ],
  },

  ficha: {
    lineas: [
      { quien: 'rey', texto: {
        melchor: 'Sabia elección. Los otros dos también están bien, pero no se lo digas.',
        gaspar: 'Perfecto. Siéntate recta. Un poco más. Ahí.',
        baltasar: '¡Esa es! Pasa, que te pongo un disco y empezamos.',
      } },
      { quien: 'rey', texto: 'Antes, el papeleo. ¿Te has portado bien este año?' },
    ],
    opciones: [
      { texto: 'Muy bien', ir: 'bien' },
      { texto: 'Define «bien»', ir: 'define' },
      { texto: 'Sin mi abogado no hablo', ir: 'abogado' },
    ],
  },
  bien: { lineas: [{ quien: 'rey', texto: 'Aquí tengo otra versión, pero la doy por buena.' }], ir: 'agujas' },
  define: { lineas: [{ quien: 'rey', texto: 'Apunto: «se ha portado regular, pero con gracia».' }], ir: 'agujas' },
  abogado: { lineas: [{ quien: 'rey', texto: 'Tu abogado se ha pedido un patinete. No es de fiar.' }], ir: 'agujas' },
  agujas: {
    lineas: [{ quien: 'rey', texto: 'Siguiente. ¿Qué tal te llevas con las agujas?' }],
    opciones: [
      { texto: 'Sin problema', ir: 'valiente' },
      { texto: 'Bien, si no las veo', ir: 'noveo' },
      { texto: 'Perdona, ¿qué agujas?', ir: 'queagujas' },
    ],
  },
  valiente: { lineas: [{ quien: 'rey', texto: 'Eso dicen todos hasta que suena la máquina.' }], ir: 'carpeta' },
  noveo: { lineas: [{ quien: 'rey', texto: 'Pues miras al camello. A él le encanta.' }], ir: 'carpeta' },
  queagujas: { lineas: [{ quien: 'rey', texto: 'Ninguna, ninguna. Unas cosquillas con tinta.' }], ir: 'carpeta' },
  carpeta: {
    lineas: [{ quien: 'rey', texto: 'Todo en orden. Te enseño el catálogo de la casa. Mente abierta, ¿eh?' }],
    ir: 'catalogo',
  },

  // Aquí se juega a "catalogo" (descartar) y después a descubrir los dos diseños de verdad.
  fondoCarpeta: {
    lineas: [
      { quien: 'rey', texto: 'Tienes criterio. Menos mal.' },
      { quien: 'rey', texto: 'Espera, que en el fondo de la carpeta quedan dos láminas.' },
      { quien: 'rey', texto: 'Me da que estas las conoces.' },
    ],
    ir: 'descubrir',
  },
  // Pregunta trampa: diga lo que diga, se lleva los dos. Solo decide cuál va primero.
  cual: {
    lineas: [{ quien: 'rey', texto: 'Venga, la pregunta difícil. ¿Con cuál te quedas?' }],
    opciones: [
      { texto: 'Con el primero', ir: 'ambos', guarda: { primero: 0 } },
      { texto: 'Con el segundo', ir: 'ambos', guarda: { primero: 1 } },
      { texto: 'No me hagas elegir', ir: 'noElige', guarda: { primero: 0 } },
    ],
  },
  ambos: {
    lineas: [
      { quien: 'rey', texto: 'Buena elección. Lo apunto y... uy.' },
      { quien: 'rey', texto: 'Aquí pone que te llevas los dos. Yo no discuto con el papeleo.' },
    ],
    ir: 'preparada',
  },
  noElige: {
    lineas: [{ quien: 'rey', texto: 'Menos mal, porque aquí pone que te llevas los dos.' }],
    ir: 'preparada',
  },
  preparada: {
    lineas: [
      { quien: 'rey', texto: '¿Ves como no cabían en el zapato? Van en el pie.' },
      { quien: 'rey', texto: 'Toma la máquina. Hoy tatúas tú, que yo llevo toda la noche de reparto. Tranquila, es piel de práctica.' },
    ],
    ir: 'tatuar',
  },
  otro: {
    lineas: [
      { quien: 'rey', texto: {
        melchor: 'Muy bien. No sueltes la máquina, que queda el otro.',
        gaspar: 'Uno perfecto. Ahora el otro, igual de recto.',
        baltasar: '¡Temazo! Ahora, la cara B.',
      } },
    ],
    ir: 'tatuar',
  },
  hecho: {
    lineas: [
      { quien: 'rey', texto: {
        melchor: 'En dos mil años he visto cosas peores. Bastantes.',
        gaspar: 'He medido los dos dos veces. Están muy bien.',
        baltasar: 'Oye, ¿tú buscas trabajo? Solo es un día al año.',
      } },
      { quien: 'rey', texto: 'Lo malo es que esta tinta se borra al cerrar la web.' },
      { quien: 'rey', texto: `Lo bueno es que ${departe} ha pasado por aquí antes que tú.` },
      { quien: 'rey', texto: 'Y te ha dejado una cosa.' },
    ],
    ir: 'caja',
  },
}

// Catálogo de tatuajes que nadie debería hacerse.
export const catalogo = [
  { dibujo: 'roscon', titulo: 'Roscón lumbar', texto: 'Incluye faba. La paga quien la encuentre.', no: 'No te dejo. Te lo digo por tu bien.' },
  { dibujo: 'qr', titulo: 'QR del wifi', texto: 'Muy práctico si vienen visitas.', no: '¿Y cuando cambies de compañía, qué?' },
  { dibujo: 'camello', titulo: 'Camello tribal', texto: 'Lo más pedido de 2003.', no: 'El modelo cobra derechos de imagen. Siguiente.' },
  { dibujo: 'retrato', titulo: `Retrato de ${departe}`, texto: 'Espalda completa, a tamaño real.', no: 'Qué detalle. Pero no.' },
]
export const descubrir = {
  titulo: 'Esto ya es otra cosa', ayuda: 'Dales la vuelta.', vistas: 'Ahora sí.',
  espera: 'Toca las láminas', seguir: 'Uf, ¿y cuál elijo?',
}
export const instruccionTatuar = 'Repasa la plantilla con el dedo'
export const animos = [
  { hasta: 0.2, texto: 'Con calma, que esto no es un rasca y gana.' },
  { hasta: 0.45, texto: 'Vas muy bien. Respira.' },
  { hasta: 0.7, texto: 'El camello asiente.' },
  { hasta: 1, texto: 'Ya casi está. No estornudes.' },
]
