'use client'

import { useState } from 'react'
import { Telefono } from './Telefono'

const partes = ['Precios', 'Horario', 'Fotos', 'Contacto']

/** El visitante quita partes de una web de ejemplo y ve qué queda. */
export default function QuitaCosas() {
  const [fuera, setFuera] = useState<string[]>([])
  const no = (p: string) => (fuera.includes(p) ? 'no' : undefined)
  return (
    <div className="par" style={{ alignItems: 'center', marginTop: 60 }}>
      <div>
        <div className="quita" role="group" aria-label="Partes de la página de ejemplo">
          {partes.map((p) => <button type="button" key={p} aria-pressed={!fuera.includes(p)} onClick={() => setFuera(fuera.includes(p) ? fuera.filter((x) => x !== p) : [...fuera, p])}>{p}</button>)}
        </div>
        <p className="nota" style={{ marginTop: 22, minHeight: 0 }}>Toca para quitar o poner. Peluquería inventada para el ejemplo.</p>
      </div>
      <div style={{ display: 'grid', placeItems: 'center' }}>
        <Telefono gira={false}>
          <div className="sw">
            <div className="top"><b>Peluquería Rosa</b><br /><span className={`hor ${no('Horario') ?? ''}`}>Abierto hasta las 20:00</span></div>
            <div className={`fot ${no('Fotos') ?? ''}`}><i /><i style={{ background: '#c9788d' }} /><i style={{ background: '#e8c9b0' }} /></div>
            <ul className={no('Precios')}><li>Corte<b>18 €</b></li><li>Corte y peinado<b>28 €</b></li><li>Color<b>35 €</b></li><li>Mechas<b>55 €</b></li></ul>
            <div className={`ped ${no('Contacto') ?? ''}`}>Pedir cita</div>
          </div>
        </Telefono>
      </div>
    </div>
  )
}
