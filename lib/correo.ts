import { URL_WEB } from './web'

/**
 * Plantilla de los correos de Aurentis Studio (respuesta automática y los que vengan).
 * Tablas y estilos en línea para que Outlook y Gmail la respeten; legible también sin imágenes.
 */
export type Correo = {
  asunto: string
  /** Titular del correo. Si no se indica, el asunto. */
  titular?: string
  /** Texto normal. Los enlaces se escriben [así](https://…). */
  parrafos: string[]
}

// Fotografía de Lorena para la firma: dirección https pública, cuadrada, de 192 px o más. Con null la firma sale sin foto.
const FOTO: string | null = `${URL_WEB}/correo/lorena-bonilla.jpg`

const WEB = `${URL_WEB}/`
const FIRMA = {
  nombre: 'Lorena Bonilla',
  cargo: 'Fundadora de Aurentis Studio',
  descripcion: 'Diseño y soluciones digitales para pequeños negocios',
  lugar: 'Córdoba · Granada · Servicios online en toda España',
}

const ENLACE = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)/g
const LETRA = 'Arial,Helvetica,sans-serif'
const img = (f: string, w: number, h: number, alt: string, extra = '') =>
  `<img src="${URL_WEB}/correo/${f}.png" width="${w}" height="${h}" alt="${alt}" style="display:block;border:0;width:${w}px;height:${h}px;${extra}">`
const tabla = (dentro: string, extra = '') => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"${extra}>${dentro}</table>`
const escapa = (t: string) => t.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
const parrafo = (t: string) =>
  `<p style="margin:0 0 18px">${escapa(t).replace(ENLACE, '<a href="$2" style="color:#1F4D3A;font-weight:bold;text-decoration:underline">$1</a>')}</p>`

export function correo({ asunto, titular = asunto, parrafos }: Correo, foto = FOTO) {
  const datos = `<td valign="middle" style="font:16px/1.45 ${LETRA};color:#ffffff"><span style="font-size:22px;line-height:1.2;font-weight:bold;color:#FFC83D">${FIRMA.nombre}</span><br>${FIRMA.cargo}<br><a href="${WEB}" style="color:#ffffff;font-weight:bold;text-decoration:underline">${WEB.slice(8, -1)}</a></td>`
  const retrato = foto
    ? `<td width="96" valign="middle" style="width:96px;padding-right:18px"><img src="${foto}" width="96" height="96" alt="${FIRMA.nombre}" style="display:block;border:0;width:96px;height:96px;border-radius:14px;color:#ffffff;font:14px/1.3 ${LETRA}"></td>`
    : ''

  const htmlContent = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escapa(asunto)}</title>
<style>@media (max-width:480px){.lado{padding-left:22px!important;padding-right:22px!important}.adorno{display:none!important}.titular{font-size:31px!important}}</style></head>
<body style="margin:0;padding:0;background:#ffffff">
${tabla(`<tr><td align="center" style="padding:20px 10px">
<!--[if mso]><table role="presentation" width="600" align="center" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
${tabla(`<tr><td class="lado" bgcolor="#FFC83D" style="background:#FFC83D;padding:28px 36px 32px;border-radius:16px 16px 0 0">${tabla(`<tr>
<td valign="top"><a href="${WEB}" style="text-decoration:none;color:#1F4D3A">${img('logo-verde', 160, 46, 'Aurentis Studio', `color:#1F4D3A;font:bold 17px/46px ${LETRA}`)}</a>
<h1 class="titular" style="margin:34px 0 0;color:#1F4D3A;font:bold 34px/1.1 ${LETRA};letter-spacing:-.02em">${escapa(titular)}</h1></td>
<td class="adorno" width="104" valign="bottom" align="right" style="width:104px">${img('simbolo', 104, 104, '')}</td></tr>`)}</td></tr>
<tr><td class="lado" style="padding:34px 36px 20px;color:#14211A;font:17px/1.6 ${LETRA};border-left:1px solid #E6E2D6;border-right:1px solid #E6E2D6">
${parrafos.map(parrafo).join('\n')}
</td></tr>
<tr><td class="lado" bgcolor="#1F4D3A" style="background:#1F4D3A;padding:28px 36px;border-radius:0 0 16px 16px">
${tabla(`<tr>${retrato}${datos}</tr>`)}
${tabla(`<tr><td style="padding-top:22px"><div style="border-top:1px solid #4A7262;font-size:0;line-height:0">&nbsp;</div></td></tr>
<tr><td style="padding-top:20px;color:#ffffff;font:14px/1.55 ${LETRA}">${img('logo-blanco', 125, 36, 'Aurentis Studio', `margin-bottom:12px;color:#ffffff;font:bold 13px/36px ${LETRA}`)}${FIRMA.descripcion}<br>${FIRMA.lugar}</td></tr>`)}
</td></tr>`, ' style="max-width:600px"')}
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>`, ' bgcolor="#ffffff"')}
</body></html>`

  const textContent = [
    ...parrafos.map((t) => t.replace(ENLACE, '$1 ($2)')),
    `${FIRMA.nombre}\n${FIRMA.cargo}\n${WEB}`,
    `${FIRMA.descripcion}\n${FIRMA.lugar}`,
  ].join('\n\n')

  return { subject: asunto, htmlContent, textContent }
}
