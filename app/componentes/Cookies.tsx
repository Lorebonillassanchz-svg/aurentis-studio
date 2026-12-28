'use client'

import Link from 'next/link'
import { useEffect, useSyncExternalStore } from 'react'
import { abrirAviso, activar, avisoVisible, elegir, escuchar, medir } from '@/lib/medir'

/** Un solo oyente para toda la web: así ningún clic se cuenta dos veces. */
function clic(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('a')
  if (!a) return
  const u = new URL(a.href, location.href)
  if (u.hostname === 'wa.me') medir('whatsapp_click', { ubicacion: a.classList.contains('wsp') ? 'boton_flotante' : a.closest('.aviso') ? 'aviso_formulario' : 'pagina' })
  else if (u.protocol === 'mailto:') medir('email_click')
  else if (u.hostname === 'www.linkedin.com') medir('linkedin_click')
  else if (u.origin === location.origin && a.matches('.boton, .hablar')) medir('cta_click', { destino: u.pathname })
}

export default function Cookies() {
  const visible = useSyncExternalStore(escuchar, avisoVisible, () => false)

  useEffect(() => {
    // A quien ya aceptó se le mide cuando la página ha terminado de cargar
    const espera = setTimeout(activar, 1500)
    document.addEventListener('click', clic, true)
    return () => {
      clearTimeout(espera)
      document.removeEventListener('click', clic, true)
    }
  }, [])

  if (!visible) return null
  return (
    <section className="ck" aria-label="Aviso de cookies">
      <p>Uso cookies de Google Analytics para saber qué páginas se visitan y mejorar la web. Solo se activan si las aceptas. <Link href="/cookies">Política de cookies</Link></p>
      <div><button type="button" onClick={() => elegir('no')}>Solo necesarias</button><button type="button" onClick={() => elegir('si')}>Aceptar</button></div>
    </section>
  )
}

export function ConfigurarCookies() {
  return <button type="button" className="ckb" onClick={abrirAviso}>Configurar cookies</button>
}
