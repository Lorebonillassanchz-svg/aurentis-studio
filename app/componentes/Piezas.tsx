import Link from 'next/link'
import type { Bloque, Seccion } from '@/lib/web'

type Color = { fondo?: string; tinta?: string }
const claro = (t?: string) => t === '#fff'

export function Sec({ fondo = '#fff', tinta = '#1F4D3A', className = 'sec', children }: Color & { className?: string; children: React.ReactNode }) {
  return <section className={className} data-ink={tinta} data-bg={fondo} style={{ background: fondo, color: claro(tinta) ? '#fff' : undefined }}>{children}</section>
}

export const Parrafos = ({ p, clase = 'parr' }: { p: string[]; clase?: string }) => <>{p.map((x) => <p className={clase} key={x}>{x}</p>)}</>

export const Titulo = ({ children, tinta = '#1F4D3A' }: { children: React.ReactNode; tinta?: string }) => <h2 className="m" style={{ color: tinta }}>{children}</h2>

export function Flecha() {
  return <svg width="34" height="26" viewBox="0 0 34 26" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true"><path d="M0 13h30M19 2l11 11-11 11" /></svg>
}

/** Título a la izquierda y texto o lista a la derecha. */
export function DosColumnas({ s, listaPrimero, children, ...c }: Color & { s: Seccion; listaPrimero?: boolean; children?: React.ReactNode }) {
  const lista = s.l && <ul className={`lis${s.p.length && !listaPrimero ? '' : ' sin'}`}>{s.l.map((x) => <li key={x}>{x}</li>)}</ul>
  return (
    <Sec {...c}>
      <div className="ancho">
        <div className="dosc">
          <Titulo tinta={c.tinta}>{s.h}</Titulo>
          <div>{listaPrimero ? <>{lista}<div style={{ height: 26 }} /><Parrafos p={s.p} /></> : <><Parrafos p={s.p} />{lista}</>}</div>
        </div>
        {children}
      </div>
    </Sec>
  )
}

/** Filas con línea que se dibuja al bajar. */
export function Filas({ bloques, numeros }: { bloques: Bloque[]; numeros?: boolean }) {
  return (
    <div className="bloq">
      {bloques.map((b, i) => (
        <div className="linea-fila" key={b.t}><h3>{numeros && <i aria-hidden="true">{i + 1}</i>}{b.t}</h3><div><Parrafos p={b.p} /></div></div>
      ))}
    </div>
  )
}

export function Dudas({ faq }: { faq: string[][] }) {
  return (
    <Sec><div className="ancho"><div style={{ marginBottom: 40 }}><Titulo>Preguntas frecuentes</Titulo></div><div className="faq">
      {faq.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
    </div></div></Sec>
  )
}

/** Banda de color con llamada a la acción. */
export function Banda({ s, href, fondo = '#FFC83D', tinta = '#1F4D3A', children }: Color & { s: Seccion; href: string; children?: React.ReactNode }) {
  return (
    <Sec fondo={fondo} tinta={tinta} className="sec precio">
      <div className="ancho dosc" style={{ color: tinta }}>
        <Titulo tinta={tinta}>{s.h}</Titulo>
        <div><Parrafos p={s.p} /><div className="botones" style={{ marginTop: 0 }}>{s.cta && <Link className={`boton${claro(tinta) ? ' claro' : ''}`} href={href}>{s.cta}</Link>}{children}</div></div>
      </div>
    </Sec>
  )
}
