// Si descargas las imágenes a /public/img/juegos, cambia esta línea por '/img/juegos'.
const IMG_BASE = 'https://dethkatstudio.com/assets/img/juegos'
const img = (path) => encodeURI(`${IMG_BASE}/${path}`)

export const LOGO = 'https://dethkatstudio.com/assets/img/logo/Dethkat_Logo.png'
export const ITCH = 'https://dethkat.itch.io/'

const OBLATIO_COVER = 'https://img.itch.zone/aW1nLzI0NjcyMjIxLnBuZw==/original/qOIg9a.png'
const TOXIC_COVER = 'https://img.itch.zone/aW1nLzI1MzIxMjc3LmpwZw==/original/jPMdDT.jpg'

// Cada juego: color, tono de sonido, portada y capturas. Los textos están en i18n.jsx.
export const WORLDS = {
  kaltor: {
    color: '#e0a43c',
    tone: [98, 146.8],
    cover: img('Kaltor Makbara/6.png'),
    shots: [img('Kaltor Makbara/6.png'), img('Kaltor Makbara/7.png'), img('Kaltor Makbara/8.png')],
  },
  oblatio: {
    color: '#ff6a3a',
    tone: [65.4, 130.8],
    cover: OBLATIO_COVER,
    shots: [OBLATIO_COVER, img('Oblatio solis/5.png'), img('Oblatio solis/7.png')],
  },
  toxic: {
    color: '#7dff3a',
    tone: [58, 61.5],
    cover: TOXIC_COVER,
    shots: [TOXIC_COVER, img('Toxic Eden/1.png'), img('Toxic Eden/3.png')],
  },
}

export const NEUTRAL_TONE = [55, 82.4]

// Galería "Nuestro mundo" (mismas 9 imágenes que la web actual).
export const GALLERY = [
  { game: 'kaltor', src: img('Kaltor Makbara/6.png'), es: 'El ritual subterráneo', en: 'The underground ritual' },
  { game: 'oblatio', src: OBLATIO_COVER, es: 'Festival de Sol Invictus', en: 'Sol Invictus festival' },
  { game: 'toxic', src: TOXIC_COVER, es: 'Isla y fauna mutada', en: 'Island and mutated fauna' },
  { game: 'kaltor', src: img('Kaltor Makbara/7.png'), es: 'Archivos ocultos', en: 'Hidden files' },
  { game: 'oblatio', src: img('Oblatio solis/5.png'), es: 'Llama sagrada', en: 'Sacred flame' },
  { game: 'toxic', src: img('Toxic Eden/1.png'), es: 'Dos máscaras', en: 'Two masks' },
  { game: 'kaltor', src: img('Kaltor Makbara/8.png'), es: 'La sombra', en: 'The shadow' },
  { game: 'oblatio', src: img('Oblatio solis/7.png'), es: 'Don divino', en: 'Divine gift' },
  { game: 'toxic', src: img('Toxic Eden/3.png'), es: 'Laboratorio', en: 'Laboratory' },
]

export const SOCIALS = [
  ['itch.io', ITCH],
  ['Instagram', 'https://www.instagram.com/dethkatstudio/'],
  ['TikTok', 'https://www.tiktok.com/@dethkatstudio'],
  ['YouTube', 'https://youtube.com/@dethkatstudios'],
  ['Reddit', 'https://www.reddit.com/user/DethkatStudio/'],
]
