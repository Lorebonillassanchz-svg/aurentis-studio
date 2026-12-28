'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { medir } from '@/lib/medir'
import { SERVICIOS, WHATSAPP } from '@/lib/web'

type Estado = 'listo' | 'enviando' | 'enviado' | 'fallo'

export default function Formulario({ opciones, boton, ok }: { opciones: string[]; boton: string; ok: string }) {
  const [estado, setEstado] = useState<Estado>('listo')
  const [mensaje, setMensaje] = useState('')
  const form = useRef<HTMLFormElement>(null)
  const aviso = useRef<HTMLParagraphElement>(null)
  const ocupado = useRef(false)

  // Si llega desde la página de un servicio, ese servicio viene marcado.
  useEffect(() => {
    const s = SERVICIOS.find((x) => x.slug === new URLSearchParams(location.search).get('servicio'))
    const campo = s && form.current?.querySelector<HTMLInputElement>(`input[value="${opciones[s.opcion]}"]`)
    if (campo) campo.checked = true
  }, [opciones])

  // Al desaparecer el formulario la página se acorta: sin esto la confirmación queda fuera de la pantalla.
  // Centrado, además, el botón flotante de WhatsApp no tapa el aviso.
  useEffect(() => {
    if (estado === 'enviado' || estado === 'fallo') aviso.current?.scrollIntoView({ block: 'center' })
  }, [estado])

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    // El botón tarda un instante en desactivarse: esto impide que salgan dos consultas en ese hueco.
    if (ocupado.current) return
    ocupado.current = true
    const datos = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    setMensaje(`Hola, Lorena. Soy ${datos.nombre}${datos.negocio ? `, de ${datos.negocio}` : ''}. ${datos.servicio} ${datos.mensaje}`)
    setEstado('enviando')
    try {
      const r = await fetch('/api/consulta', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) })
      setEstado(r.ok ? 'enviado' : 'fallo')
      // Solo cuando Brevo ha aceptado la consulta. «servicio» es una de las opciones fijas, no un dato personal.
      if (r.ok) medir('generate_lead', { servicio: datos.servicio })
    } catch {
      setEstado('fallo')
    } finally {
      ocupado.current = false
    }
  }

  if (estado === 'enviado') return <p className="aviso" role="status" ref={aviso}>{ok}</p>

  return (
    <form className="form" ref={form} onSubmit={enviar}>
      <fieldset><legend style={{ marginTop: 26 }}>Servicio de interés</legend>
        <div className="chips">{opciones.map((o) => <label key={o}><input type="radio" name="servicio" value={o} required /><span>{o.replace(/\.$/, '')}</span></label>)}</div>
      </fieldset>
      <label className="campo" htmlFor="nombre">Nombre</label><input id="nombre" name="nombre" autoComplete="name" maxLength={100} required />
      <label className="campo" htmlFor="email">Correo electrónico</label><input id="email" name="email" type="email" autoComplete="email" maxLength={200} required />
      <label className="campo" htmlFor="negocio">Nombre de tu negocio (opcional)</label><input id="negocio" name="negocio" autoComplete="organization" maxLength={150} />
      <label className="campo" htmlFor="mensaje">Cuéntame qué necesitas</label><textarea id="mensaje" name="mensaje" maxLength={3000} required />
      <div className="trampa" aria-hidden="true"><label htmlFor="web2">No rellenar</label><input id="web2" name="web2" tabIndex={-1} autoComplete="off" /></div>
      <label className="ac"><input type="checkbox" name="privacidad" value="si" required /><span>He leído y acepto la <Link href="/privacidad">política de privacidad</Link>.</span></label>
      <button className="boton" style={{ marginTop: 26 }} disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando' : boton}</button>
      {estado === 'fallo' && <p className="aviso" role="alert" ref={aviso}>No se ha podido enviar. <a href={`${WHATSAPP}?text=${encodeURIComponent(mensaje)}`}>Mándame este mismo mensaje por WhatsApp</a>.</p>}
    </form>
  )
}
