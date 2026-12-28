import { URL_WEB } from './web'

// Respuesta automática a quien escribe por el formulario. Texto aprobado: no lleva nada de lo que envía el visitante.
export const ASUNTO = '¡Hemos recibido tu mensaje!'

const PARRAFOS = [
  'Hola:',
  'Gracias por ponerte en contacto con Aurentis Studio y contarme un poquito sobre tu negocio.',
  'He recibido tu mensaje correctamente. Revisaré lo que me has contado y me pondré en contacto contigo para conocer mejor lo que necesitas y ver cómo podemos darle forma.',
  'Mientras tanto, puedes echar un vistazo a nuestros proyectos y servicios en nuestra web.',
  '¡Gracias por confiar en Aurentis Studio!',
]
const WEB = `${URL_WEB}/`

export const TEXTO = [...PARRAFOS, `Un saludo,\n\nLorena Bonilla\nFundadora de Aurentis Studio\n${WEB}`].join('\n\n')

// Tablas y estilos en línea: es lo que Outlook y Gmail respetan.
const enlace = (t: string) => `<a href="${WEB}" style="color:#1F4D3A;font-weight:bold;text-decoration:underline">${t}</a>`
const p = (t: string) => `<p style="margin:0 0 18px">${t}</p>`

export const HTML = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${ASUNTO}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff"><tr><td align="center" style="padding:24px 16px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">
<tr><td bgcolor="#1F4D3A" style="background:#1F4D3A;padding:14px 8px;border-radius:12px"><img src="${URL_WEB}/logo.png" width="200" height="50" alt="Aurentis Studio" style="display:block;border:0;width:200px;height:50px;color:#ffffff;font:bold 20px/50px Arial,Helvetica,sans-serif"></td></tr>
<tr><td style="padding:32px 24px 8px;color:#14211A;font:17px/1.6 Arial,Helvetica,sans-serif">
${PARRAFOS.map((t) => p(t.replace('nuestra web', enlace('nuestra web')))).join('\n')}
${p('Un saludo,')}
<p style="margin:0"><b>Lorena Bonilla</b><br>Fundadora de Aurentis Studio<br>${enlace(WEB)}</p>
</td></tr></table>
</td></tr></table>
</body></html>`
