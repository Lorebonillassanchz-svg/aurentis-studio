'use client'

import { useEffect, useState } from 'react'

// x, y: centro del papel en unidades de la escena (100 de ancho). La fila de destino la marca el orden.
const papeles = [
  { x: 27, y: 14, r: -5, clase: 'men', papel: '¿Tienes hueco el jueves?', fila: 'Cita: jueves a las 17:00' },
  { x: 75, y: 13, r: 6, clase: 'fac', papel: 'Factura de la luz', fila: 'Factura guardada en Gastos' },
  { x: 24, y: 42, r: 7, clase: 'not', papel: 'Llamar a Marta por lo del presupuesto', fila: 'Aviso: llamar a Marta' },
  { x: 74, y: 42, r: -6, clase: 'ped', papel: 'Pedido 214: dos cajas', fila: 'Pedido 214 registrado' },
]
const FILA = 81, PASO = 8.2

/** Papeles sueltos que acaban en la lista del día. Dos se guardan solos y los otros dos quedan para tocarlos. */
export default function Bandeja() {
  const [dentro, setDentro] = useState<number[]>([])

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    const t = [0, 2].map((i, n) => setTimeout(() => setDentro((d) => (d.includes(i) ? d : [...d, i])), 1400 + n * 1300))
    return () => t.forEach(clearTimeout)
  }, [])

  return (
    <div className="dg-ban">
      <div className="esce" role="group" aria-label="Ejemplo: papeles sueltos que acaban en la lista del día">
        <svg viewBox="0 0 100 116" aria-hidden="true">
          {papeles.map((p, i) => <path key={p.clase} className={dentro.includes(i) ? 'si' : undefined} d={`M${p.x} ${p.y}C${p.x} ${p.y + 26} 50 ${i < 2 ? 40 : 52} 50 68`} />)}
        </svg>
        <div className="lista">
          <b>Hoy</b>
          <ul>{papeles.map((p, i) => <li key={p.clase} className={dentro.includes(i) ? 'si' : undefined}><span>{p.fila}</span></li>)}</ul>
        </div>
        {papeles.map((p, i) => {
          const si = dentro.includes(i)
          return (
            <button key={p.clase} type="button" aria-pressed={si} className={p.clase} onClick={() => setDentro(si ? dentro.filter((n) => n !== i) : [...dentro, i])}
              style={{ left: `${p.x}%`, top: `${(p.y / 116) * 100}%`, '--r': `${p.r}deg`, '--dx': `${50 - p.x}cqw`, '--dy': `${FILA + i * PASO - p.y}cqw` } as React.CSSProperties}>
              <span>{p.papel}{p.clase === 'fac' && <i aria-hidden="true" />}</span>
            </button>
          )
        })}
      </div>
      <p className="nota">Ejemplo inventado. Toca un papel para guardarlo o volver a sacarlo.</p>
    </div>
  )
}
