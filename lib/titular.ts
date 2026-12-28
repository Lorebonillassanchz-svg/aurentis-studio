// Datos legales de la titular. Se escriben en Vercel (Settings > Environment Variables), nunca en el código.
// Acaban publicados en el aviso legal y en la política de privacidad, que es donde la ley los pide.
const dato = (v?: string) => v?.trim() ?? ''

const NOMBRE = dato(process.env.TITULAR_NOMBRE)
const NIF = dato(process.env.TITULAR_NIF)
const DOMICILIO = dato(process.env.TITULAR_DOMICILIO)

/** Solo se usan si están los tres: a medias se queda el texto anterior y las páginas siguen sin indexarse. */
export const COMPLETO = !!(NOMBRE && NIF && DOMICILIO)

export const TITULAR = COMPLETO
  ? `${NOMBRE}, titular de Aurentis Studio. NIF: ${NIF}. Domicilio: ${DOMICILIO}.`
  : 'Lorena Bonilla, Aurentis Studio. Córdoba, España.'
