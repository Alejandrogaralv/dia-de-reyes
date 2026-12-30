// Coge automáticamente todas las imágenes que haya en src/disenos.
const ficheros = import.meta.glob('./disenos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, query: '?url', import: 'default',
})

const ejemplo = (n, dibujo) =>
  'data:image/svg+xml,' + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="720" viewBox="0 0 300 360"><rect width="300" height="360" fill="#fff"/><g fill="none" stroke="#161616" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">${dibujo}</g><text x="150" y="335" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#161616">DISEÑO DE EJEMPLO ${n}</text></svg>`)

const ejemplos = [
  ejemplo(1, '<path d="M150 285V150M150 235c-40 0-60-20-62-48 34 0 58 16 62 48zM150 215c40 0 60-20 62-48-34 0-58 16-62 48z"/><circle cx="150" cy="95" r="20"/><path d="M150 75c-22-40 22-40 0 0M168 86c30-34 44 6 0 9M166 108c44 8 18 42-10 6M134 108c-44 8-18 42 10 6M132 86c-30-34-44 6 0 9"/>'),
  ejemplo(2, '<path d="M185 70a90 90 0 1 0 40 150a75 75 0 1 1-40-150z"/><path d="M215 95l7 18 18 7-18 7-7 18-7-18-18-7 18-7zM245 170l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/>'),
]

const propios = Object.keys(ficheros).sort().map((k) => ficheros[k])
export const sonEjemplos = propios.length === 0
export const disenos = sonEjemplos ? ejemplos : propios
