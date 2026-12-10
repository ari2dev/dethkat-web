import { createContext, useContext, useEffect, useState } from 'react'

const DICT = {
  es: {
    nav: { home: 'Inicio', games: 'Juegos', gallery: 'Fotos', news: 'Pacto', contact: 'Carta' },
    bar: {
      soundOn: 'Sonido encendido', soundOff: 'Sonido apagado',
      lightOff: 'Apagar la luz', lightOn: 'Encender la luz', lang: 'Switch to English', brand: 'Ir al inicio',
    },
    hero: {
      lead: 'Estudio independiente de videojuegos en Sevilla. Creamos pesadillas y sueños: experiencias atmosféricas, visuales e inmersivas.',
      cta1: 'Ver los juegos', cta2: 'Escríbenos',
      hint: 'Empuja las letras. Pulsa el logo.',
      logoBtn: 'Logo de DethKat: púlsalo',
    },
    ticker: ['Pesadillas', 'Sueños', 'Sevilla', 'Kaltor Makbara', 'Oblatio Solis', 'Toxic Eden'],
    games: {
      title: 'Elige una carta.',
      intro: 'Tres juegos, tres mundos. Gira una carta para conocerla y entra en su mundo: la web cambiará de color, de símbolo y de sonido.',
      flip: 'Girar carta', back: 'Volver', enter: 'Entrar en este mundo', active: 'Mundo activo',
      leave: 'Salir del mundo', itch: 'Ver en itch.io',
      kaltor: { name: 'Kaltor Makbara', tag: 'El ritual subterráneo', text: 'Un viaje oscuro a través de tumbas olvidadas y secretos ancestrales.', fact: '' },
      oblatio: { name: 'Oblatio Solis', tag: 'Festival de Sol Invictus', text: 'En pleno festival para venerar a Sol Invictus, en el centro de la Roma antigua, las ofrendas se han acabado y el dios está insatisfecho. La gran llama de la plaza comienza a apagarse.', fact: 'Juego descargable para Windows' },
      toxic: { name: 'Toxic Eden', tag: 'Isla y fauna mutada', text: 'Un paraíso contaminado donde la naturaleza ha aprendido a defenderse.', fact: '' },
    },
    gallery: {
      title: 'Nuestro mundo.',
      hint: 'Un montón de fotos sobre la mesa. Arrástralas por donde quieras o púlsalas para verlas grandes.',
      shuffle: 'Barajar', sort: 'Ordenar', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente',
    },
    news: {
      title: 'Recibe novedades.',
      text: 'Entérate antes que nadie de nuestros próximos videojuegos, eventos, proyectos y lanzamientos.',
      latest: 'Oblatio Solis ya se puede descargar en itch.io para Windows.',
      placeholder: 'tu@correo.com',
      hold: 'Mantén pulsado para enviar', sealing: 'Enviando…', sending: 'Enviando…',
      ok: 'Pacto sellado. Gracias.', invalid: 'Escribe un correo válido antes de sellar.',
      storeTitle: 'Descubre nuestros productos exclusivos.', storeBtn: 'Preguntar por la tienda',
    },
    archives: {
      title: 'Archivos ocultos',
      text: 'Aquí vivirán bocetos, notas de desarrollo y avances. Cada sello que encuentras abre un documento. Apaga la luz para buscarlos mejor.',
      count: 'Sellos rotos', of: 'de',
      reward: 'Los tres sellos están rotos. Aquí irá un tráiler secreto, un código de descuento o un adelanto exclusivo.',
      files: ['La sombra', 'Llama sagrada', 'Dos máscaras'],
    },
    contact: {
      title: 'Hablemos.',
      intro: 'Escríbenos para colaboraciones, prensa, dudas sobre la tienda o soporte de nuestros juegos. Leemos todos los mensajes.',
      formTitle: 'Formulario de contacto',
      name: 'Nombre y apellidos', namePh: 'Tu nombre',
      email: 'Correo electrónico', emailPh: 'nombre@correo.com',
      subject: 'Tipo de consulta',
      subjects: ['Colaboración', 'Prensa', 'Tienda', 'Soporte', 'Otro'],
      help: [
        'Propuestas de trabajo conjunto: arte, música, programación u otros proyectos.',
        'Entrevistas, reseñas y material para medios.',
        'Dudas sobre productos y pedidos.',
        'Problemas técnicos con alguno de nuestros juegos.',
        'Cualquier otra consulta.',
      ],
      game: 'Juego afectado (opcional)',
      games: ['Ninguno en concreto', 'Kaltor Makbara', 'Oblatio Solis', 'Toxic Eden'],
      message: 'Mensaje', messagePh: 'Cuéntanos qué necesitas con el mayor detalle posible.',
      consent: 'Acepto que DethKat Studio use estos datos solo para responder a mi consulta.',
      send: 'Enviar mensaje', sending: 'Enviando…',
      errName: 'Escribe tu nombre.', errEmail: 'Escribe un correo válido.',
      errMessage: 'El mensaje debe tener al menos 10 caracteres.', errConsent: 'Necesitamos tu consentimiento para poder responderte.',
      doneTitle: 'Mensaje enviado',
      ok: 'Lo hemos recibido. Te responderemos por correo lo antes posible.', again: 'Enviar otro mensaje',
      error: 'No se pudo enviar el mensaje. Inténtalo de nuevo en unos minutos.',
      noconfig: 'El formulario aún no está conectado a tu correo. Falta configurarlo (mira el README).',
      location: 'Ubicación', city: 'Sevilla, España', answer: 'Respuesta', answerTxt: 'Por correo electrónico, lo antes posible', follow: 'Redes',
    },
    footer: { made: 'Hecho con pasión.' },
  },
  en: {
    nav: { home: 'Home', games: 'Games', gallery: 'Photos', news: 'Pact', contact: 'Letter' },
    bar: {
      soundOn: 'Sound on', soundOff: 'Sound off',
      lightOff: 'Turn the light off', lightOn: 'Turn the light on', lang: 'Cambiar a español', brand: 'Back to the top',
    },
    hero: {
      lead: 'Independent video game studio from Seville. We craft nightmares and dreams: atmospheric, visual, immersive experiences.',
      cta1: 'See the games', cta2: 'Write to us',
      hint: 'Push the letters. Tap the logo.',
      logoBtn: 'DethKat logo: tap it',
    },
    ticker: ['Nightmares', 'Dreams', 'Seville', 'Kaltor Makbara', 'Oblatio Solis', 'Toxic Eden'],
    games: {
      title: 'Pick a card.',
      intro: 'Three games, three worlds. Flip a card to get to know it, then step into its world: the site changes colour, symbol and sound.',
      flip: 'Flip card', back: 'Back', enter: 'Enter this world', active: 'Active world',
      leave: 'Leave the world', itch: 'See on itch.io',
      kaltor: { name: 'Kaltor Makbara', tag: 'The underground ritual', text: 'A dark journey through forgotten tombs and ancient secrets.', fact: '' },
      oblatio: { name: 'Oblatio Solis', tag: 'Sol Invictus festival', text: 'During the festival honouring Sol Invictus in the heart of ancient Rome, the offerings have run out and the god is displeased. The great flame in the square begins to die.', fact: 'Downloadable game for Windows' },
      toxic: { name: 'Toxic Eden', tag: 'Island and mutated fauna', text: 'A contaminated paradise where nature has learned to defend itself.', fact: '' },
    },
    gallery: {
      title: 'Our world.',
      hint: 'A pile of photos on the table. Drag them anywhere, or tap one to see it large.',
      shuffle: 'Shuffle', sort: 'Tidy up', close: 'Close', prev: 'Previous', next: 'Next',
    },
    news: {
      title: 'Sign the pact.',
      text: 'Be the first to hear about our upcoming games, events, projects and launches.',
      latest: 'Oblatio Solis can now be downloaded on itch.io for Windows.',
      placeholder: 'you@email.com',
      hold: 'Press and hold to seal', sealing: 'Sealing…', sending: 'Sending…',
      ok: 'Pact sealed. Thank you.', invalid: 'Enter a valid email before sealing.',
      storeTitle: 'Discover our exclusive products.', storeBtn: 'Ask about the shop',
    },
    archives: {
      title: 'Hidden files',
      text: 'Sketches, dev notes and sneak peeks will live here. Every seal you find opens a document. Turn the light off to hunt them better.',
      count: 'Seals broken', of: 'of',
      reward: 'All three seals are broken. A secret trailer, a discount code or an exclusive preview will go here.',
      files: ['The shadow', 'Sacred flame', 'Two masks'],
    },
    contact: {
      title: 'Let’s talk.',
      intro: 'Write to us about collaborations, press, shop questions or support for our games. We read every message.',
      formTitle: 'Contact form',
      name: 'Full name', namePh: 'Your name',
      email: 'Email address', emailPh: 'name@email.com',
      subject: 'Type of enquiry',
      subjects: ['Collaboration', 'Press', 'Shop', 'Support', 'Other'],
      help: [
        'Proposals to work together: art, music, programming or other projects.',
        'Interviews, reviews and material for media.',
        'Questions about products and orders.',
        'Technical problems with one of our games.',
        'Any other enquiry.',
      ],
      game: 'Game concerned (optional)',
      games: ['None in particular', 'Kaltor Makbara', 'Oblatio Solis', 'Toxic Eden'],
      message: 'Message', messagePh: 'Tell us what you need in as much detail as you can.',
      consent: 'I agree that DethKat Studio uses this data only to answer my enquiry.',
      send: 'Send message', sending: 'Sending…',
      errName: 'Enter your name.', errEmail: 'Enter a valid email.',
      errMessage: 'The message must be at least 10 characters long.', errConsent: 'We need your consent so we can reply to you.',
      doneTitle: 'Message sent', ref: 'Reference',
      ok: 'We have received it. We will reply by email as soon as we can.', again: 'Send another message',
      error: 'The message could not be sent. Please try again in a few minutes.',
      noconfig: 'The form is not connected to your email yet. It still needs setting up (see the README).',
      location: 'Location', city: 'Seville, Spain', answer: 'Reply', answerTxt: 'By email, as soon as we can', follow: 'Social',
    },
    footer: { made: 'Made with passion.' },
  },
}

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') || (navigator.language?.startsWith('en') ? 'en' : 'es') } catch { return 'es' }
  })
  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* sin almacenamiento */ }
  }, [lang])
  return <LangContext.Provider value={{ lang, setLang, t: DICT[lang] }}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)
