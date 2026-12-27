import Image from 'next/image'
import { metadatos, T } from '@/lib/web'
import { Banda, Parrafos, Sec } from '../componentes/Piezas'

export const metadata = metadatos('/portafolio')

export default function Proyectos() {
  const p = T['/portafolio']
  const [proyectos, final] = p.secs
  const ids = ['glow-up-studio', 'horofincas'], fondos = ['#330508', '#1D4E89']
  return (
    <>
      <Sec fondo="#FFC83D"><div className="ancho dosc" style={{ paddingTop: 60, alignItems: 'end' }}><h1 className="m verde">{p.h1}</h1><div><Parrafos p={p.intro} /></div></div></Sec>
      {proyectos.b!.map((b, i) => (
        <section className="sec" key={b.t} id={ids[i]} data-ink="#fff" data-bg={fondos[i]} style={{ background: fondos[i], color: '#fff', overflow: 'hidden' }}>
          <div className="ancho dosc">
            <div><h2>{b.t}</h2><p className="parr" style={{ marginTop: 16, fontWeight: 700 }}>{b.cat}</p></div>
            <div><Parrafos p={b.p} /><h3 style={{ margin: '34px 0 0', fontSize: 22 }}>Soluciones trabajadas:</h3><ul className="lis" style={{ marginTop: 14 }}>{b.l!.map((x) => <li key={x}>{x}</li>)}</ul></div>
          </div>
          {i === 0 ? (
            <>
              <div className="tira t1" data-x="-1">{[['logo-glow', 'Logo'], ['tarjetas', 'Tarjetas de visita'], ['letrero', 'Letrero redondo']].map(([f, a]) => <Image key={f} src={`/img/${f}.jpg`} width={1000} height={620} sizes="70vw" alt={`${a} de Glow Up Studio`} />)}</div>
              <div className="tira" data-x="1">{[['monograma', 'Iniciales GU'], ['rotulo', 'Rótulo en la pared'], ['fachada', 'Fachada con el letrero']].map(([f, a]) => <Image key={f} src={`/img/${f}.jpg`} width={1000} height={620} sizes="70vw" alt={`${a} de Glow Up Studio`} />)}</div>
              <p className="ancho nota" style={{ marginTop: 18 }}>Las tarjetas, el letrero, el rótulo y la fachada son simulaciones del diseño.</p>
            </>
          ) : (
            <div className="ancho" style={{ marginTop: 60 }}><Image src="/img/programa.jpg" width={1400} height={466} sizes="95vw" alt="Panel de HoroFincas con avisos y tareas de ejemplo" style={{ width: '100%', height: 'auto', borderRadius: 16 }} /><p className="nota" style={{ marginTop: 16 }}>Los datos de la pantalla son de ejemplo.</p></div>
          )}
        </section>
      ))}
      <Banda s={final} href="/contacto" />
    </>
  )
}
