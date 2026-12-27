import Link from 'next/link'
import { metadatos, SERVICIOS, T } from '@/lib/web'
import { Banda, Flecha, Parrafos, Sec, Titulo } from '../componentes/Piezas'

export const metadata = metadatos('/servicios')

export default function Servicios() {
  const p = T['/servicios']
  const [lista, duda] = p.secs
  return (
    <>
      <Sec fondo="#FFC83D"><div className="ancho dosc" style={{ paddingTop: 60, alignItems: 'end' }}><h1 className="m verde">{p.h1}</h1><div><Parrafos p={p.intro} /></div></div></Sec>
      <Sec>
        <div className="ancho" style={{ marginBottom: 50 }}><Titulo>{lista.h}</Titulo><div style={{ marginTop: 18 }}><Parrafos p={lista.p} /></div></div>
        {lista.b!.map((x, i) => {
          const s = SERVICIOS[i]
          return <Link className="ruta" key={s.slug} href={`/servicios/${s.slug}`} aria-label={`${x.cta}. ${x.t}`} style={{ '--c': s.fondo, '--t': s.tinta } as React.CSSProperties}><b>{x.t}</b><span>{x.p.map((t) => <span key={t} style={{ display: 'block', marginBottom: 10 }}>{t}</span>)}<u style={{ fontWeight: 700, textUnderlineOffset: 5 }}>{x.cta}</u></span><Flecha /></Link>
        })}
      </Sec>
      <Banda s={duda} href="/contacto" />
    </>
  )
}
