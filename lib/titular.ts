// Datos legales de la titular. El domicilio sale solo en el aviso legal, que es donde lo pide la LSSI (art. 10).
// Falta el NIF/NIE por decisión suya: si más adelante quiere mostrarlo, basta con crear TITULAR_NIF en Vercel.
export const TITULAR = 'Lorena Bonilla Sánchez, titular de Aurentis Studio.'
export const DOMICILIO = 'Calle El Algarrobo, 10, 14006 Córdoba, España.'
const nif = process.env.TITULAR_NIF?.trim()
export const NIF = nif ? `NIF: ${nif}.` : ''
