'use client'

import Link from 'next/link'
import { useState } from 'react'
import { BUSCADOR } from '@/contenido/digitalizacion'

/** En móvil la respuesta se abre bajo la frase elegida; en pantallas anchas, en la columna de al lado. */
export default function Buscador({ href }: { href: string }) {
  const [cual, setCual] = useState<number | null>(null)
  return (
    <div className="dg-bus">
      {BUSCADOR.lista.map(([q, r], i) => (
        <div className="op" key={q}>
          <button type="button" aria-expanded={cual === i} aria-controls={`idea-${i}`} onClick={() => setCual(cual === i ? null : i)}>{q}</button>
          <div className="idea" id={`idea-${i}`} hidden={cual !== i}><p>{r}</p><Link className="boton" href={href}>{BUSCADOR.cta}</Link></div>
        </div>
      ))}
      {cual === null && <p className="vacio">{BUSCADOR.vacio}</p>}
    </div>
  )
}
