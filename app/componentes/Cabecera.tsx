'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { SERVICIOS } from '@/lib/web'
import Logo from './Logo'

export default function Cabecera() {
  const ruta = usePathname()
  const [abierto, setAbierto] = useState(false)
  const sub = useRef<HTMLDetailsElement>(null)
  const en = (r: string) => (ruta === r ? ('page' as const) : undefined)

  const cerrar = () => {
    setAbierto(false)
    if (sub.current) sub.current.open = false
  }

  useEffect(() => {
    document.documentElement.style.overflow = abierto ? 'hidden' : ''
    if (abierto && sub.current) sub.current.open = true
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && cerrar()
    const fuera = (e: MouseEvent) => {
      if (!abierto && sub.current?.open && !sub.current.contains(e.target as Node)) sub.current.open = false
    }
    document.addEventListener('keydown', tecla)
    document.addEventListener('click', fuera)
    return () => {
      document.documentElement.style.overflow = ''
      document.removeEventListener('keydown', tecla)
      document.removeEventListener('click', fuera)
    }
  }, [abierto])

  return (
    <header className={`cab${abierto ? ' abierto' : ''}`} id="cab">
      <Link href="/" aria-label="Aurentis Studio, inicio" onClick={cerrar}><Logo /></Link>
      <button className="abre" type="button" aria-expanded={abierto} aria-controls="menu" onClick={() => setAbierto(!abierto)}>{abierto ? 'Cerrar' : 'Menú'}</button>
      <nav className="menu" id="menu" aria-label="Principal" onClick={(e) => (e.target as HTMLElement).closest('a') && cerrar()}>
        <Link href="/" aria-current={en('/')}>Inicio</Link>
        <details ref={sub} className={ruta.startsWith('/servicios') ? 'aqui' : undefined}>
          <summary>Servicios</summary>
          <div>
            <Link href="/servicios" aria-current={en('/servicios')}>Todos los servicios</Link>
            {SERVICIOS.map((s) => <Link key={s.slug} href={`/servicios/${s.slug}`} aria-current={en(`/servicios/${s.slug}`)}>{s.nombre}</Link>)}
          </div>
        </details>
        <Link href="/proceso" aria-current={en('/proceso')}>Proceso</Link>
        <Link href="/portafolio" aria-current={en('/portafolio')}>Proyectos</Link>
        <Link href="/sobre-mi" aria-current={en('/sobre-mi')}>Sobre mí</Link>
        <Link className="hablar" href="/contacto" aria-current={en('/contacto')}>Contacto</Link>
      </nav>
    </header>
  )
}
