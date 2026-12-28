import { correo } from './correo'
import { URL_WEB } from './web'

// Respuesta automática a quien escribe por el formulario. Texto aprobado: no lleva nada de lo que envía el visitante.
export const RESPUESTA = correo({
  asunto: '¡Hemos recibido tu mensaje!',
  parrafos: [
    'Hola:',
    'Gracias por ponerte en contacto con Aurentis Studio y contarme un poquito sobre tu negocio.',
    'He recibido tu mensaje correctamente. Revisaré lo que me has contado y me pondré en contacto contigo para conocer mejor lo que necesitas y ver cómo podemos darle forma.',
    `Mientras tanto, puedes echar un vistazo a nuestros proyectos y servicios en [nuestra web](${URL_WEB}/).`,
    '¡Gracias por confiar en Aurentis Studio!',
    'Un saludo,',
  ],
})
