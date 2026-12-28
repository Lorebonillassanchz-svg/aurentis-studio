'use client'

import { useState } from 'react'
import { AREAS } from '@/contenido/digitalizacion'

const dibujos = [
  <div className="d1" key="1"><p>¿Abres el sábado?</p><p>Sí, de 10:00 a 14:00</p></div>,
  <div className="d2" key="2"><p><b>Marta Ruiz</b>Presupuesto enviado</p><p>Llamar el jueves</p></div>,
  <div className="d3" key="3"><p><i /><i /><i /></p><p>Total: 121,00 €</p></div>,
  <div className="d4" key="4"><i /><i /><i /><i /><p>Quedan 3</p></div>,
  <div className="d5" key="5"><p>Pedir material</p><p>Avisar a Luis</p><p>Enviar factura</p></div>,
  <div className="d6" key="6"><i /><i /><i /><i /><i /><i /></div>,
]

/** Seis áreas. Al abrir una, los ejemplos ocupan el mismo hueco que el dibujo y la página no salta. */
export default function Areas() {
  const [abiertas, setAbiertas] = useState<number[]>([])
  return (
    <div className="dg-are">
      {AREAS.lista.map((a, i) => {
        const si = abiertas.includes(i)
        return (
          <article key={a.t} className={si ? 'si' : undefined} style={{ background: a.fondo, color: a.tinta }}>
            <h3><button type="button" aria-expanded={si} aria-controls={`area-${i}`} onClick={() => setAbiertas(si ? abiertas.filter((n) => n !== i) : [...abiertas, i])}><i aria-hidden="true">0{i + 1}</i>{a.t}</button></h3>
            <div className="caras">
              <div className="cara"><div className="dib" aria-hidden="true">{dibujos[i]}</div><p>{a.p}</p></div>
              <ul className="cara" id={`area-${i}`}>{a.l.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            <span className="mas" aria-hidden="true">{si ? 'Cerrar' : 'Ver ejemplos'}</span>
          </article>
        )
      })}
    </div>
  )
}
