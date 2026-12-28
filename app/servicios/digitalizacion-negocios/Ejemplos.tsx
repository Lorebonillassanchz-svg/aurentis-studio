'use client'

import { useState } from 'react'
import { EJEMPLOS } from '@/contenido/digitalizacion'

/** Los mismos cinco papeles antes y después: torcidos y a mano, o en fila y casi todos resueltos. */
export default function Ejemplos() {
  const [cual, setCual] = useState(0)
  const [despues, setDespues] = useState(false)
  return (
    <div className="dg-eje">
      <div className="quien" role="group" aria-label="Tipo de negocio">
        {EJEMPLOS.lista.map((e, i) => <button type="button" key={e.t} aria-pressed={cual === i} onClick={() => { setCual(i); setDespues(false) }}>{e.t}</button>)}
      </div>
      {EJEMPLOS.lista.map((e, i) => (
        <div key={e.t} hidden={cual !== i} className={despues ? 'caso si' : 'caso'}>
          <div className="arriba">
            <div className="inter" role="group" aria-label={`${e.t}: antes y después`}>
              <button type="button" aria-pressed={!despues} onClick={() => setDespues(false)}>Antes</button>
              <button type="button" aria-pressed={despues} onClick={() => setDespues(true)}>Después</button>
            </div>
            <div className="frase"><p className="parr" aria-hidden={despues}>{e.antes}</p><p className="parr" aria-hidden={!despues}>{e.despues}</p></div>
          </div>
          <ol>
            {e.pasos.map(([a, d, tu], n) => (
              <li key={a} className={tu ? 'tu' : undefined} style={{ '--n': n } as React.CSSProperties}><span aria-hidden={despues}>{a}</span><span aria-hidden={!despues}>{d}</span></li>
            ))}
          </ol>
        </div>
      ))}
      <p className="ley"><span><i />Lo haces tú</span><span><i />Se hace solo</span></p>
    </div>
  )
}
