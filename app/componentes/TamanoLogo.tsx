'use client'

import { useState } from 'react'
import Logo from './Logo'

/** Al reducir el logo, cuando las letras dejan de leerse, pasa a la versión corta. */
export default function TamanoLogo() {
  const [v, setV] = useState(100)
  const k = (v / 100) ** 2
  const corto = k < 0.12
  return (
    <div className="tamano">
      <div className="ver"><Logo soloSimbolo={corto} etiqueta="Logo de Aurentis Studio" style={{ width: corto ? `calc(22px + ${k * 420}px)` : `calc(26px + (min(82vw, 960px) - 26px) * ${k})` }} /></div>
      <label htmlFor="tam">Cambia el tamaño</label>
      <input id="tam" type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} />
    </div>
  )
}
